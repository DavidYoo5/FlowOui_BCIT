import Form from "next/form";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import "./FilterBar.css";

// Search box and drop-down filters above a staff list (BEM block: .filter-bar).
// It's a GET form, so the filters end up in the URL (?q=…&visa=…) and the page reads them
// from searchParams. Press Enter or the magnifier to apply.
//   action   the page's URL, e.g. "/staff/clients"
//   search   { value, label, placeholder }
//   filters  [{ name, label, value, options: [{ value, label }] }]: one drop-down each
export function FilterBar({ action, search, filters = [] }) {
    return (
        <Form
            action={action}
            role="search"
            className="filter-bar"
            style={{ "--filter-count": filters.length }}
        >
            <div className="filter-bar__search">
                <label htmlFor="filter-q" className="visually-hidden">
                    {search.label}
                </label>
                <Input
                    variant="filter"
                    id="filter-q"
                    name="q"
                    type="search"
                    defaultValue={search.value}
                    placeholder={search.placeholder}
                />
                <button type="submit" className="filter-bar__go">
                    <Search aria-hidden />
                    <span className="visually-hidden">Search</span>
                </button>
            </div>
            {filters.map((filter) => (
                <div key={filter.name}>
                    <label
                        htmlFor={`filter-${filter.name}`}
                        className="visually-hidden"
                    >
                        {filter.label}
                    </label>
                    <Select
                        variant="filter"
                        id={`filter-${filter.name}`}
                        name={filter.name}
                        defaultValue={filter.value}
                    >
                        {filter.options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </Select>
                </div>
            ))}
        </Form>
    );
}
