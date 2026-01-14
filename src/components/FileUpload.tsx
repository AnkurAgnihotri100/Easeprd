"use client";

import { useState } from "react";
import Papa from "papaparse";
import { Upload } from "lucide-react";

interface FileUploadProps {
    onDataLoaded: (data: any[]) => void;
}

export function FileUpload({ onDataLoaded }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const processFile = (file: File) => {
        setFileName(file.name);
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                onDataLoaded(results.data);
            },
            error: (error) => {
                console.error("CSV Error:", error);
                alert("Error parsing CSV");
            },
        });
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) processFile(files[0]);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
                border: "2px dashed " + (isDragging ? "var(--color-primary)" : "var(--color-border)"),
                borderRadius: "var(--radius)",
                padding: "3rem",
                textAlign: "center",
                backgroundColor: isDragging ? "rgba(37, 99, 235, 0.05)" : "transparent",
                transition: "all 0.2s",
                cursor: "pointer",
                position: "relative",
            }}
        >
            <input
                type="file"
                accept=".csv"
                onChange={handleChange}
                style={{
                    opacity: 0,
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",
                }}
            />
            <div style={{ pointerEvents: "none" }}>
                <Upload size={32} style={{ marginBottom: "1rem", color: "var(--color-text-secondary)" }} />
                <p style={{ fontWeight: 500, marginBottom: "0.5rem" }}>
                    {fileName ? fileName : "Upload CSV File"}
                </p>
                <p className="text-muted text-sm">
                    {fileName ? "Click or drag to replace" : "Drag and drop or click to browse"}
                </p>
            </div>
        </div>
    );
}
