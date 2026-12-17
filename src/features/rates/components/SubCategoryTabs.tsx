import { AppTabs } from '@/components/common/AppTabs'

interface SubCategoryTabsProps {
  /** Sub category names. */
  names: string[]
  value: string
  onChange: (name: string) => void
}

export function SubCategoryTabs({ names, value, onChange }: SubCategoryTabsProps) {
  return (
    <AppTabs
      dense
      label="Category"
      value={value}
      options={names.map((name) => ({ value: name, label: name }))}
      onChange={onChange}
    />
  )
}
