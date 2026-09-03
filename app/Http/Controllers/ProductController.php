<?php

namespace App\Http\Controllers;

use App\Http\Services\Product\DeleteProductService;
use App\Http\Services\Product\GetAllProductService;
use App\Http\Services\Product\GetStaffProductService;
use App\Http\Services\Product\StoreProductService;
use App\Http\Services\Product\ToggleAvailabilityService;
use App\Http\Services\Product\UpdateProductService;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function __construct(
        private GetAllProductService $getAllProductService,
        private GetStaffProductService $getStaffProductService,
        private StoreProductService $storeProductService,
        private UpdateProductService $updateProductService,
        private DeleteProductService $deleteProductService,
        private ToggleAvailabilityService $toggleAvailabilityService,
    ) {}

    public function index(Request $request)
    {
        $user       = Auth::user();
        $search     = $request->query('search');
        $categoryId = $request->query('category') ? (int) $request->query('category') : null;
        $sort       = $request->query('sort', 'created_at');
        $order      = $request->query('order', 'desc');
        $perPage    = max(1, (int) $request->query('per_page', 10));

        $products = $user->isAdmin()
            ? $this->getAllProductService->handle($search, $categoryId, $sort, $order, $perPage)
            : $this->getStaffProductService->handle($search, $categoryId, $perPage);

        $categories = Category::where('is_active', true)->orderBy('name')->get(['id', 'name']);

        $total      = Product::count();
        $available  = Product::where('is_available', true)->count();

        return Inertia::render('Dashboard/Product/Product', [
            'items'      => $products,
            'categories' => $categories,
            'canManage'  => $user->isAdmin(),
            'product_stats' => [
                'total'          => $total,
                'available'      => $available,
                'out_of_stock'   => $total - $available,
                'avg_profit'     => $user->isAdmin()
                    ? (float) Product::selectRaw('AVG(sell_price - buy_price) as avg_profit')->value('avg_profit')
                    : null,
                'avg_sell_price' => $user->isStaff()
                    ? (float) Product::avg('sell_price')
                    : null,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();
        $buyPriceRules = $user->isAdmin() ? ['required', 'integer', 'min:0'] : ['nullable', 'integer', 'min:0'];

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,png,webp', 'max:2048'],
            'category_id' => ['nullable', 'integer', 'exists:categories,id'],
            'buy_price' => $buyPriceRules,
            'sell_price' => ['required', 'integer', 'min:0'],
            'is_available' => ['boolean'],
        ]);

        if ($user->isStaff()) {
            $validated['buy_price'] = 0;
        }

        $image = $request->file('image');
        unset($validated['image']);

        $this->storeProductService->handle($validated, $image);

        return back()->with('success', 'Barang berhasil ditambahkan.');
    }

    public function update(Request $request, Product $product)
    {
        $user = Auth::user();
        $buyPriceRules = $user->isAdmin() ? ['required', 'integer', 'min:0'] : ['nullable', 'integer', 'min:0'];

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'image' => ['nullable', 'image', 'mimes:jpg,png,webp', 'max:2048'],
            'category_id' => ['nullable', 'integer', 'exists:categories,id'],
            'buy_price' => $buyPriceRules,
            'sell_price' => ['required', 'integer', 'min:0'],
            'is_available' => ['boolean'],
        ]);

        if ($user->isStaff()) {
            $validated['buy_price'] = 0;
        }

        $image = $request->file('image');
        unset($validated['image']);

        $this->updateProductService->handle($product, $validated, $image);

        return back()->with('success', 'Barang berhasil diperbarui.');
    }

    public function destroy(Product $product)
    {
        $this->deleteProductService->handle($product);

        return back()->with('success', 'Barang berhasil dihapus.');
    }

    public function bulkDestroy(Request $request)
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:products,id'],
        ]);

        Product::whereIn('id', $validated['ids'])->delete();

        return back()->with('success', count($validated['ids']) . ' barang berhasil dihapus.');
    }

    public function toggleAvailable(Product $product)
    {
        $this->toggleAvailabilityService->handle($product);

        $status = $product->fresh()->is_available ? 'Tersedia' : 'Tidak Tersedia';

        return back()->with('success', "Status barang diubah menjadi {$status}.");
    }
}
