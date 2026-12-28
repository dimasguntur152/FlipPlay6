<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'judul' => 'required|string|max:255|unique:media,judul',
            'jenis' => 'required|string|max:255',
            'genre' => 'required|string|max:255',
            'file_path' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:10240',
        ];
    }

    public function messages(): array
    {
        return [
            'judul.required' => 'Judul media wajib diisi.',
            'judul.unique' => 'Judul media ini sudah ada di database.',
            'jenis.required' => 'Jenis media wajib diisi.',
            'genre.required' => 'Genre media wajib diisi.',
            'file_path.image' => 'File harus berupa gambar.',
            'file_path.mimes' => 'Format file harus JPG, JPEG, PNG, atau WEBP.',
            'file_path.max' => 'Ukuran file maksimal 10 MB.',
        ];
    }
}
