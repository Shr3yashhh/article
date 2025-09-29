/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback } from "react";
import AsyncSelect from "react-select/async";
import AsyncCreatableSelect from "react-select/async-creatable";
import { miniCMSFetch } from "@/utils";
import { debounce } from "lodash";

export type TagOption = {
  value: string;
  label: string;
};

type TagSearchFilterProps = {
  value: TagOption[];
  onChange: (value: TagOption[]) => void;
  placeholder?: string;
  allowCreate?: boolean;
};

const customStyles = {
  control: (base: any, state: any) => ({
    ...base,
    backgroundColor: "#ffffff",
    borderColor: state.isFocused ? "#e82c3a" : "#e5e7eb",
    borderWidth: "1px",
    borderRadius: "9999px",
    padding: "0.75rem 2.5rem",
    width: "100%",
    boxShadow: state.isFocused ? "0 0 0 2px #e82c3a40" : "none",
    "&:hover": { borderColor: "#e82c3a" },
    minHeight: "auto",
    cursor: "text",
  }),
  placeholder: (base: any) => ({
    ...base,
    textAlign: "center",
    color: "#9ca3af",
  }),
  valueContainer: (base: any) => ({
    ...base,
    padding: 0,
    justifyContent: "center",
  }),
  input: (base: any) => ({
    ...base,
    textAlign: "center",
  }),
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: "#e82c3a15",
    borderRadius: "0.375rem",
  }),
  multiValueLabel: (base: any) => ({
    ...base,
    color: "#e82c3a",
    fontWeight: 500,
  }),
  multiValueRemove: (base: any) => ({
    ...base,
    color: "#e82c3a",
    cursor: "pointer",
    ":hover": { backgroundColor: "#e82c3a", color: "white" },
  }),
  menu: (base: any) => ({
    ...base,
    borderRadius: "0.5rem",
    marginTop: "4px",
    zIndex: 20,
  }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isFocused ? "#e82c3a10" : "white",
    color: state.isSelected ? "#e82c3a" : "#232528",
    "&:hover": { backgroundColor: "#e82c3a10" },
  }),
};

const TagSearchFilter: React.FC<TagSearchFilterProps> = ({
  value,
  onChange,
  placeholder = "Search & select tags...",
  allowCreate = false,
}) => {
  const fetchTags = async (inputValue: string): Promise<TagOption[]> => {
    if (inputValue.trim().length < 3) return []; // Minimum 3 characters to search

    try {
      const res = await miniCMSFetch.get<{
        payload: { data: { id: number; name: string; slug: string }[] };
      }>(`tags?search=${encodeURIComponent(inputValue)}`);

      return res.payload.data.map((tag) => ({
        value: tag.slug,
        label: tag.name,
      }));
    } catch (err) {
      console.error("Failed to fetch tags:", err);
      return [];
    }
  };

  const debouncedLoadOptions = useCallback(
    debounce((inputValue: string, callback: (options: TagOption[]) => void) => {
      fetchTags(inputValue).then(callback);
    }, 500),
    []
  );

  const SelectComponent = allowCreate ? AsyncCreatableSelect : AsyncSelect;

  return (
    <div className="w-[320px] min-w-[320px]">
      <SelectComponent
        isMulti
        cacheOptions={false}
        defaultOptions={[]}
        loadOptions={(inputValue, callback) =>
          debouncedLoadOptions(inputValue, callback)
        }
        value={value}
        onChange={(selected) => onChange(selected as TagOption[])}
        placeholder={placeholder}
        isClearable
        isSearchable
        styles={customStyles}
        noOptionsMessage={({ inputValue }) =>
          inputValue.trim().length < 3
            ? "Type at least 3 characters..."
            : "No tags found"
        }
        onCreateOption={
          allowCreate
            ? (inputValue) => {
                const newOption = { value: inputValue, label: inputValue };
                onChange([...(value || []), newOption]);
              }
            : undefined
        }
      />
    </div>
  );
};

export default TagSearchFilter;
