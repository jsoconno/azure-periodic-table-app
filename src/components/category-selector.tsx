import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Categories } from '@/app/constants';

export const categoryColors: Record<Categories, string> = {
  [Categories.GENERAL]: '#87929d',
  [Categories.NETWORKING]: '#e66464',
  [Categories.COMPUTEANDWEB]: '#e68b45',
  [Categories.CONTAINERS]: '#dfb234',
  [Categories.DATABASES]: '#96b93c',
  [Categories.STORAGE]: '#38ae6b',
  [Categories.AIANDML]: '#2da7ae',
  [Categories.ANALYTICSANDIOT]: '#4f95d7',
  [Categories.VIRTUALDESKTOP]: '#727ace',
  [Categories.DEVTOOLS]: '#a278d1',
  [Categories.INTEGRATION]: '#c276bd',
  [Categories.MIGRATION]: '#ce78a1',
  [Categories.SECURITY]: '#488c90',
  [Categories.MANAGEMENT]: '#da7890',
};

export function CategoryDot({ category }: { category: Categories }) {
  return <span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: categoryColors[category] }} />;
}

export function CategorySelector({ value, onChange }: { value: Categories | ''; onChange: (value: Categories | '') => void }) {
  return (
    <Select value={value || 'all'} onValueChange={next => onChange(next === 'all' ? '' : next as Categories)}>
      <SelectTrigger aria-label="Filter by category" className="h-11 w-auto min-w-[9rem] gap-3 bg-background">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All categories</SelectItem>
        {Object.values(Categories).map(category => (
          <SelectItem key={category} value={category} textValue={category}>
            <span className="flex items-center gap-2"><CategoryDot category={category} />{category}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
