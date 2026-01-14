"use client";

import { ChangeEvent } from "react";

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function TextInput({ value, onChange, placeholder }: TextInputProps) {
    return (
        <textarea
            className="input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            style={{
                minHeight: "300px",
                resize: "vertical",
                fontFamily: "inherit",
                lineHeight: "1.6",
            }}
        />
    );
}
