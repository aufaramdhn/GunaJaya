<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $allowedSorts = ['name', 'created_at'];
        $sort  = in_array($request->query('sort'), $allowedSorts) ? $request->query('sort') : 'name';
        $order = $request->query('order') === 'desc' ? 'desc' : 'asc';

        $categories = Category::withCount('products')
            ->orderBy($sort, $order)
            ->get();

        return response()->json($categories);
    }

    public function store(Request $request)
    {
        $request->merge(['name' => ucwords(strtolower($request->name))]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name'],
        ]);

        Category::create($validated);

        return back()->with('success', 'Kategori berhasil ditambahkan.');
    }

    public function update(Request $request, Category $category)
    {
        $request->merge(['name' => ucwords(strtolower($request->name))]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name,' . $category->id],
        ]);

        $category->update($validated);

        return back()->with('success', 'Kategori berhasil diperbarui.');
    }

    public function destroy(Category $category)
    {
        if ($category->products()->exists()) {
            return back()->with('error', "Kategori '{$category->name}' tidak bisa dihapus karena masih memiliki produk.");
        }

        $category->delete();

        return back()->with('success', 'Kategori berhasil dihapus.');
    }

    public function bulkDestroy(Request $request)
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:categories,id'],
        ]);

        $inUse = Category::whereIn('id', $validated['ids'])->whereHas('products')->pluck('name');

        if ($inUse->isNotEmpty()) {
            return back()->with('error', "Kategori {$inUse->join(', ')} tidak bisa dihapus karena masih memiliki produk.");
        }

        Category::whereIn('id', $validated['ids'])->delete();

        return back()->with('success', count($validated['ids']) . ' kategori berhasil dihapus.');
    }

    public function toggleActive(Category $category)
    {
        $category->update(['is_active' => !$category->is_active]);

        $status = $category->is_active ? 'Aktif' : 'Non-Aktif';

        return back()->with('success', "Status kategori diubah menjadi {$status}.");
    }
}
