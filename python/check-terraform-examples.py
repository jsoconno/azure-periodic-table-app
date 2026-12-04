"""Check example resource, data source, attribute and block names against provider schemas."""

import json
import sys
from pathlib import Path

import hcl2

META = {"count", "for_each", "depends_on", "lifecycle", "provider", "timeouts", "dynamic"}


def validate(block, values, location):
    attrs = block.get("attributes", {})
    nested = block.get("block_types", {})
    for name in values.keys() - attrs.keys() - nested.keys() - META:
        yield f"{location}: unknown argument {name}"
    for name, attr in attrs.items():
        if attr.get("required") and name not in values:
            yield f"{location}: missing {name}"
    for name, spec in nested.items():
        children = values.get(name, [])
        if len(children) < spec.get("min_items", 0):
            yield f"{location}: missing block {name}"
        for child in children:
            yield from validate(spec["block"], child, f"{location}.{name}")


def main():
    providers = json.loads(Path(sys.argv[1]).read_text())["provider_schemas"].values()
    errors = []
    files = sorted(Path("public/azure/code/terraform").glob("*.tf"))
    if not files:
        raise ValueError("Terraform examples are missing")
    for kind, field in [("resource", "resource_schemas"), ("data", "data_source_schemas")]:
        schemas = {key: value for provider in providers for key, value in provider.get(field, {}).items()}
        for path in files:
            for declaration in hcl2.loads(path.read_text()).get(kind, []):
                for name, instances in declaration.items():
                    if name not in schemas:
                        errors.append(f"{path}: unknown {kind} {name}")
                        continue
                    for body in instances.values():
                        errors.extend(validate(schemas[name]["block"], body, f"{path}:{name}"))
    if errors:
        sys.exit("\n".join(errors))
    print(f"Checked {len(files)} Terraform examples.")


if __name__ == "__main__":
    main()
