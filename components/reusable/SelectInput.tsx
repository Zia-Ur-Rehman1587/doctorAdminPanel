'use client';

import { ChevronRight } from 'lucide-react';
import { useId, useState } from 'react';
import Select from 'react-select';

interface OptionType {
    value: string;
    label: string;
}

interface SingleSelectFieldProps {
    name: string;
    label: string;
    value: string;
    onChange: (value: any) => void;
    setLabel?: (value: string) => void;
    options: OptionType[];
    required?: boolean;
    className?: string;
    error?: string;
    isOptional?: boolean;
    disabled?: boolean;
}

const SelectField: React.FC<SingleSelectFieldProps> = ({
    name,
    label,
    value,
    setLabel,
    onChange,
    options,
    required = false,
    className = '',
    error,
    isOptional = false,
    disabled = false,
}) => {
    const selectId = useId();
    const [menuOpen, setMenuOpen] = useState(false);

    const selectedOption =
        options.find((opt) => opt.value === value) || null;

    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && (
                <label htmlFor={name} className="text-neutral-800">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                    {isOptional && (
                        <span className="text-red-500 ml-1">(optional)</span>
                    )}
                </label>
            )}

            <div className="relative">
                <Select<OptionType, false>
                    instanceId={selectId}
                    id={name}
                    name={name}
                    options={options}
                    value={selectedOption}
                    isSearchable
                    menuPlacement="auto"
                    menuPosition="absolute"
                    isClearable
                    isDisabled={disabled}
                    placeholder={`Select ${label || 'Name'}`}
                    classNamePrefix="react-select"
                    onMenuOpen={() => setMenuOpen(true)}
                    onMenuClose={() => setMenuOpen(false)}
                    onChange={(newValue: any) => {
                        onChange(newValue?.value || '');
                        setLabel?.(newValue?.label || '');
                    }}
                    styles={{
                        control: (base, state) => ({
                            ...base,
                            borderRadius: '12px',
                            paddingLeft: '1.2rem',
                            paddingRight: '2.2rem',
                            paddingTop: '0.4rem',
                            paddingBottom: '0.4rem',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            boxShadow: state.isFocused
                                ? '0 0 0 1px #e5e7eb'
                                : 'none',
                            borderColor: '#e5e7eb',
                            '&:hover': {
                                borderColor: '#e5e7eb',
                            },
                        }),
                        menu: (base) => ({
                            ...base,
                            borderRadius: '0.5rem',
                            zIndex: 50,
                        }),
                        option: (base, state) => ({
                            ...base,
                            backgroundColor:
                                state.isFocused || state.isSelected
                                    ? '#e5e7eb'
                                    : 'white',
                            color: 'black',
                            cursor: 'pointer',
                        }),
                        placeholder: (base) => ({
                            ...base,
                            color: '#231E41',
                        }),
                        dropdownIndicator: () => ({
                            display: 'none',
                        }),
                        indicatorSeparator: () => ({
                            display: 'none',
                        }),
                    }}
                />

                {/* ✅ FIXED CHEVRON */}
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronRight
                        className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                            menuOpen ? '-rotate-90' : 'rotate-90'
                        }`}
                    />
                </div>
            </div>

            {error && (
                <span className="text-sm text-red-500 px-1">{error}</span>
            )}
        </div>
    );
};

export default SelectField;
