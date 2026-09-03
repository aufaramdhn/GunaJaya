<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Customer;
use App\Models\Debt;
use App\Models\Installment;
use App\Models\Product;
use App\Models\Transaction;
use App\Models\TransactionItems;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    private array $products = [];
    private array $customers = [];
    private array $userIds = [];

    public function run(): void
    {
        $this->seedUsers();
        $this->seedCategories();
        $this->seedProducts();
        $this->seedCustomers();
        $this->seedTransactions();
    }

    // -------------------------------------------------------------------------
    // Users
    // -------------------------------------------------------------------------

    private function seedUsers(): void
    {
        $admin = User::factory()->create([
            'name'     => 'Admin',
            'username' => 'admin',
            'password' => bcrypt('admin1234'),
            'role'     => 'admin',
        ]);

        $staff = User::factory()->create([
            'name'     => 'Staff',
            'username' => 'staff',
            'password' => bcrypt('staff1234'),
            'role'     => 'staff',
        ]);

        $this->userIds = [$admin->id, $staff->id];
    }

    // -------------------------------------------------------------------------
    // Categories & Products
    // -------------------------------------------------------------------------

    private function seedCategories(): void
    {
        $categories = [
            'Semen & Beton',
            'Besi & Baja',
            'Kayu & Triplek',
            'Cat & Pelapisan',
            'Pipa & Sanitasi',
            'Keramik & Lantai',
        ];

        foreach ($categories as $name) {
            Category::create(['name' => $name, 'is_active' => true]);
        }
    }

    private function seedProducts(): void
    {
        $catalog = [
            'Semen & Beton'   => [
                ['Semen Tiga Roda 50kg', 58000, 68000],
                ['Semen Holcim 50kg', 57000, 67000],
                ['Semen Gresik 50kg', 58000, 68000],
                ['Bata Merah (per biji)', 700, 1200],
                ['Hebel / Bata Ringan 10cm', 8500, 12000],
            ],
            'Besi & Baja'     => [
                ['Besi Ulir D10 12m', 88000, 105000],
                ['Besi Ulir D13 12m', 148000, 175000],
                ['Besi Polos D8 12m', 65000, 80000],
                ['Besi Hollow 40x40 1.2mm', 95000, 115000],
                ['Kawat Bendrat 1kg', 18000, 25000],
            ],
            'Kayu & Triplek'  => [
                ['Triplek 9mm 122x244', 135000, 165000],
                ['Triplek 12mm 122x244', 175000, 210000],
                ['Papan Meranti 3x20x400cm', 55000, 70000],
                ['Kayu Usuk 5x7x400cm', 48000, 62000],
                ['GRC Board 6mm 120x240', 95000, 118000],
            ],
            'Cat & Pelapisan' => [
                ['Cat Tembok Dulux 5kg', 185000, 225000],
                ['Cat Tembok Mowilex 5kg', 175000, 215000],
                ['Cat Kayu Avian 1kg', 55000, 70000],
                ['Plamir Tembok 5kg', 38000, 52000],
            ],
            'Pipa & Sanitasi' => [
                ['Pipa PVC AW 3/4" 4m', 42000, 58000],
                ['Pipa PVC AW 1/2" 4m', 28000, 40000],
                ['Pipa PVC D 4" 4m', 88000, 110000],
                ['Kran Air Wasser 1/2"', 35000, 50000],
                ['Sok Drat Dalam 1/2"', 3500, 6000],
            ],
            'Keramik & Lantai' => [
                ['Keramik Lantai 40x40 Roman', 75000, 95000],
                ['Keramik Dinding 25x40 Asia', 58000, 75000],
                ['Keramik Granit 60x60 Essenza', 185000, 230000],
                ['Nat Keramik Putih 1kg', 12000, 18000],
                ['Lem Keramik MU 402 25kg', 68000, 88000],
            ],
        ];

        $unavailableSlots = [
            'Semen & Beton'    => [3],
            'Besi & Baja'      => [2],
            'Kayu & Triplek'   => [0],
            'Pipa & Sanitasi'  => [4],
            'Keramik & Lantai' => [2],
        ];

        foreach ($catalog as $categoryName => $items) {
            $category    = Category::where('name', $categoryName)->first();
            $unavailable = $unavailableSlots[$categoryName] ?? [];

            foreach ($items as $idx => [$name, $buy, $sell]) {
                $product = Product::create([
                    'name'         => $name,
                    'category_id'  => $category->id,
                    'buy_price'    => $buy,
                    'sell_price'   => $sell,
                    'is_available' => !\in_array($idx, $unavailable),
                ]);

                $this->products[] = $product;
            }
        }
    }

    // -------------------------------------------------------------------------
    // Customers
    // -------------------------------------------------------------------------

    private function seedCustomers(): void
    {
        $withDebt = [
            ['Budi Santoso', '081234567890', 'Jl. Merdeka No. 5, Bandung', 'Pelanggan tetap'],
            ['Sari Dewi', '082345678901', 'Jl. Sudirman No. 12, Jakarta', null],
            ['Ahmad Fauzi', '083456789012', 'Jl. Diponegoro No. 8, Surabaya', 'Sering kasbon'],
            ['Rina Marlina', '084567890123', 'Jl. Pahlawan No. 3, Semarang', null],
            ['Doni Prasetyo', '085678901234', 'Jl. Ahmad Yani No. 17, Yogyakarta', 'VIP customer'],
        ];

        $withPaidDebt = [
            ['Hendra Wijaya', '086789012345', 'Jl. Gatot Subroto No. 9, Bandung', null],
            ['Maya Sari', '087890123456', 'Jl. Imam Bonjol No. 4, Jakarta', 'Sudah lunas semua'],
            ['Yusuf Ridwan', '088901234567', 'Jl. Pemuda No. 21, Semarang', null],
        ];

        $noDebt = [
            ['Dewi Lestari', '089012345678', 'Jl. Cendana No. 2, Bogor', null],
            ['Riko Saputra', '081122334455', null, null],
            ['Fitri Handayani', '082233445566', 'Jl. Kenanga No. 7, Depok', null],
            ['Bambang Irawan', '083344556677', null, 'Bayar tunai selalu'],
            ['Lina Kusuma', '084455667788', 'Jl. Melati No. 15, Bekasi', null],
            ['Andika Pratama', '085566778899', null, null],
            ['Nurul Hidayah', '086677889900', 'Jl. Mawar No. 6, Tangerang', null],
        ];

        foreach ($withDebt as [$name, $phone, $address, $notes]) {
            $this->customers['with_debt'][] = Customer::create(array_filter([
                'name'    => $name,
                'phone'   => $phone,
                'address' => $address,
                'notes'   => $notes,
            ], fn ($v) => $v !== null));
        }

        foreach ($withPaidDebt as [$name, $phone, $address, $notes]) {
            $this->customers['paid_debt'][] = Customer::create(array_filter([
                'name'    => $name,
                'phone'   => $phone,
                'address' => $address,
                'notes'   => $notes,
            ], fn ($v) => $v !== null));
        }

        foreach ($noDebt as [$name, $phone, $address, $notes]) {
            $c = array_filter(['name' => $name, 'phone' => $phone, 'address' => $address, 'notes' => $notes], fn ($v) => $v !== null);
            $this->customers['no_debt'][] = Customer::create($c);
        }
    }

    // -------------------------------------------------------------------------
    // Transactions
    // -------------------------------------------------------------------------

    private function seedTransactions(): void
    {
        $today   = Carbon::today();
        $current = $today->copy()->subMonths(6)->startOfDay();

        while ($current->lte($today)) {
            $daysAgo = (int) $current->diffInDays($today);

            $count = match (true) {
                $daysAgo === 0       => 8,
                $daysAgo === 1       => 6,
                $daysAgo <= 6        => 4,
                $daysAgo <= 29       => 3,
                $daysAgo % 7 === 0   => 5,
                $daysAgo % 3 === 0   => 4,
                default              => 3,
            };

            for ($i = 0; $i < $count; $i++) {
                $date     = $current->copy()->setTime(rand(8, 20), rand(0, 59));
                $customer = $i % 3 === 0 ? $this->randomCustomer() : null;
                $this->makeTransaction($date, $this->randomMethod(), $customer);
            }

            $current->addDay();
        }

        foreach ($this->customers['with_debt'] as $idx => $customer) {
            $daysAgo = [0, 5, 12, 20, 35][$idx] ?? 10;
            $date    = $today->copy()->subDays($daysAgo)->setTime(10, 0);
            $this->makeKasbonTransaction($date, $customer, 'Berjalan', $idx);
        }

        foreach ($this->customers['paid_debt'] as $idx => $customer) {
            $daysAgo = [45, 60, 75][$idx] ?? 50;
            $date    = $today->copy()->subDays($daysAgo)->setTime(10, 0);
            $this->makeKasbonTransaction($date, $customer, 'Lunas', $idx);
        }
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    private function makeTransaction(Carbon $date, string $method, ?Customer $customer): void
    {
        $itemCount   = rand(1, 3);
        $pickedItems = $this->pickProducts($itemCount);

        $total  = 0;
        $profit = 0;
        $rows   = [];

        foreach ($pickedItems as [$product, $qty]) {
            $subtotal = $product->sell_price * $qty;
            $total   += $subtotal;
            $profit  += ($product->sell_price - $product->buy_price) * $qty;
            $rows[]   = [
                'product_id'   => $product->id,
                'product_name' => $product->name,
                'sell_price'   => $product->sell_price,
                'buy_price'    => $product->buy_price,
                'quantity'     => $qty,
                'subtotal'     => $subtotal,
            ];
        }

        [$paidAmount, $changeAmount, $reference] = $this->paymentDetails($method, $total);

        $trx = Transaction::create([
            'user_id'            => $this->userIds[array_rand($this->userIds)],
            'customer_id'        => $customer?->id,
            'payment_method'     => $method,
            'total'              => $total,
            'profit'             => $profit,
            'paid_amount'        => $paidAmount,
            'change_amount'      => $changeAmount,
            'transfer_reference' => $reference,
            'created_at'         => $date,
            'updated_at'         => $date,
        ]);

        foreach ($rows as $row) {
            TransactionItems::create(array_merge($row, [
                'transaction_id' => $trx->id,
                'created_at'     => $date,
                'updated_at'     => $date,
            ]));
        }
    }

    private function makeKasbonTransaction(Carbon $date, Customer $customer, string $debtStatus, int $idx): void
    {
        $pickedItems = $this->pickProducts(2);

        $total  = 0;
        $profit = 0;
        $rows   = [];

        foreach ($pickedItems as [$product, $qty]) {
            $subtotal = $product->sell_price * $qty;
            $total   += $subtotal;
            $profit  += ($product->sell_price - $product->buy_price) * $qty;
            $rows[]   = [
                'product_id'   => $product->id,
                'product_name' => $product->name,
                'sell_price'   => $product->sell_price,
                'buy_price'    => $product->buy_price,
                'quantity'     => $qty,
                'subtotal'     => $subtotal,
            ];
        }

        $trx = Transaction::create([
            'user_id'        => $this->userIds[0],
            'customer_id'    => $customer->id,
            'payment_method' => 'kasbon',
            'total'          => $total,
            'profit'         => $profit,
            'paid_amount'    => 0,
            'change_amount'  => 0,
            'created_at'     => $date,
            'updated_at'     => $date,
        ]);

        foreach ($rows as $row) {
            TransactionItems::create(array_merge($row, [
                'transaction_id' => $trx->id,
                'created_at'     => $date,
                'updated_at'     => $date,
            ]));
        }

        $installmentCount = 3;
        $perInstallment   = (int) ceil($total / $installmentCount);
        $paidAmount       = $debtStatus === 'Lunas' ? $total : (int) floor($total / 3);

        $debt = Debt::create([
            'customer_id'        => $customer->id,
            'transaction_id'     => $trx->id,
            'title'              => 'Kasbon Transaksi #' . $trx->id,
            'principal'          => $total,
            'interest'           => 0,
            'total_amount'       => $total,
            'paid_amount'        => $paidAmount,
            'total_installments' => $installmentCount,
            'status'             => $debtStatus,
            'issue_date'         => $date->toDateString(),
        ]);

        for ($i = 1; $i <= $installmentCount; $i++) {
            $dueDate      = $date->copy()->addMonths($i);
            $isLastRow    = ($i === $installmentCount);
            $billAmount   = $isLastRow ? ($total - ($perInstallment * ($installmentCount - 1))) : $perInstallment;

            if ($debtStatus === 'Lunas') {
                $installmentStatus = 'Lunas';
                $installmentPaid   = $billAmount;
                $paidDate          = $dueDate->copy()->subDays(rand(1, 5))->toDateString();
            } elseif ($i === 1) {
                $installmentStatus = 'Lunas';
                $installmentPaid   = $billAmount;
                $paidDate          = $dueDate->copy()->subDays(rand(1, 5))->toDateString();
            } else {
                $installmentStatus = 'Belum Lunas';
                $installmentPaid   = 0;
                $paidDate          = null;
            }

            Installment::create([
                'debt_id'     => $debt->id,
                'order'       => $i,
                'due_date'    => $dueDate->toDateString(),
                'total_bill'  => $billAmount,
                'principal'   => $billAmount,
                'interest'    => 0,
                'paid_amount' => $installmentPaid,
                'status'      => $installmentStatus,
                'paid_date'   => $paidDate,
            ]);
        }
    }

    private function pickProducts(int $count): array
    {
        $available = array_filter($this->products, fn ($p) => $p->is_available);
        $available = array_values($available);
        $picked    = [];
        $used      = [];

        for ($i = 0; $i < $count; $i++) {
            do {
                $idx = array_rand($available);
            } while (\in_array($idx, $used) && \count($used) < \count($available));

            $used[]   = $idx;
            $picked[] = [$available[$idx], rand(1, 5)];
        }

        return $picked;
    }

    private function paymentDetails(string $method, int $total): array
    {
        return match ($method) {
            'cash' => (function () use ($total) {
                $roundedUp = (int) ceil($total / 5000) * 5000;
                $paid      = $roundedUp + (rand(0, 3) * 5000);
                return [$paid, $paid - $total, null];
            })(),
            'transfer' => [$total, 0, 'TF' . strtoupper(substr(md5(uniqid()), 0, 8))],
            default    => [0, 0, null],
        };
    }

    private function randomMethod(): string
    {
        // 'kasbon' sengaja tidak dimasukkan di sini — transaksi kasbon wajib
        // punya Debt + Installment pasangan, dan itu cuma dibuat lewat
        // makeKasbonTransaction() untuk customer 'with_debt' / 'paid_debt'.
        $pool = ['cash', 'cash', 'cash', 'transfer'];
        return $pool[array_rand($pool)];
    }

    private function randomCustomer(): ?Customer
    {
        $all = array_merge(
            $this->customers['no_debt'] ?? [],
            $this->customers['with_debt'] ?? [],
            $this->customers['paid_debt'] ?? [],
        );

        return empty($all) ? null : $all[array_rand($all)];
    }
}
