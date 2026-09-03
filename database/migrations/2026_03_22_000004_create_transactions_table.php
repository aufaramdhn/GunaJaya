<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('customer_id')->nullable();
            $table->unsignedInteger('total')->default(0);
            $table->unsignedInteger('profit')->default(0);
            $table->timestamps();
            $table->enum('payment_method', ['cash', 'transfer', 'kasbon'])->default('cash')->after('customer_id');
            $table->unsignedInteger('paid_amount')->default(0)->after('profit');
            $table->unsignedInteger('change_amount')->default(0)->after('paid_amount');
            $table->string('transfer_reference')->nullable()->after('change_amount');

            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            $table->foreign('customer_id')->references('id')->on('customers')->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};