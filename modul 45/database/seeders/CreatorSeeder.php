<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class CreatorSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Creator',
            'email' => 'creator@flip.com',
            'password' => Hash::make('password123'),
            'role' => 'creator',
        ]);
    }
}
