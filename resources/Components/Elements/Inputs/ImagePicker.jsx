import React, { useState, useEffect } from "react";
import { Image as ImageIcon, UploadCloud } from "lucide-react";

/**
 * ImagePicker - Komponen unggul gambar dengan pratinjau
 * @param {string} name - Nama input
 * @param {string} initialPreview - URL gambar awal (opsional)
 * @param {function} onChange - Menangkap event perubahan file { target: { name, value: file_blob } }
 */
const ImagePicker = ({
    name = "image",
    initialPreview = null,
    onChange,
    error,
    hintTitle = "Unggah Gambar Resolusi Layar",
    hintDesc = "Format yang didukung: JPG, PNG, WEBP.",
    hintSpecs = "Rasio rekomendasi: 16:9 (Landscape). Max 2MB.",
    className = "",
}) => {
    const [preview, setPreview] = useState(initialPreview);

    // Sync if parent updates initialPreview async
    useEffect(() => {
        setPreview(initialPreview || null);
    }, [initialPreview]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
            if (onChange) onChange(e);
        }
    };

    return (
        <div
            className={`flex flex-col sm:flex-row gap-4 items-stretch sm:items-center ${className}`}
        >
            {/* Preview Dropzone Area */}
            <div
                className={`w-full sm:w-24 sm:h-24 aspect-square shrink-0 rounded-xl border-2 border-dashed flex items-center justify-center bg-base-0 overflow-hidden relative group transition-colors cursor-pointer ${error ? "border-danger-500" : "border-border-300 hover:border-primary-600/50"}`}
            >
                {preview ? (
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <ImageIcon size={24} className="text-text-400" />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <UploadCloud size={20} className="text-white" />
                </div>
                <input
                    type="file"
                    name={name}
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full appearance-none"
                />
            </div>

            {/* Instruction Area */}
            <div className="flex-1 text-sm leading-relaxed text-text-600">
                <p className="font-semibold text-text-800 mb-0.5">
                    {hintTitle}
                </p>
                <p>{hintDesc}</p>
                <p dangerouslySetInnerHTML={{ __html: hintSpecs }} />
                {error && (
                    <p className="text-danger-700 font-semibold mt-1">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
};

export default ImagePicker;
