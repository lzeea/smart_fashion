// ============================================
// SMART FASHION RECOMMENDATION SYSTEM
// Rule-Based AI Engine
// ============================================

// Knowledge Base - Rule-Based System
const knowledgeBase = {
    // Rules untuk warna kulit
    warnaKulit: {
        'putih': {
            warnaCocok: ['Navy', 'Pastel Pink', 'Mint Green', 'Lavender', 'Beige', 'Soft Blue'],
            warnaHindari: ['Putih Murni', 'Krem Terang']
        },
        'sawo-matang': {
            warnaCocok: ['Navy', 'Olive', 'Mustard', 'Terracotta', 'Burgundy', 'Forest Green'],
            warnaHindari: ['Hitam Murni', 'Abu-abu Gelap']
        },
        'coklat': {
            warnaCocok: ['Cream', 'Camel', 'Warm Brown', 'Gold', 'Orange', 'Red'],
            warnaHindari: ['Putih', 'Pastel Terang']
        },
        'gelap': {
            warnaCocok: ['Bold Colors', 'Vibrant Red', 'Royal Blue', 'Emerald Green', 'Purple', 'Orange'],
            warnaHindari: ['Hitam Murni', 'Abu-abu Gelap']
        }
    },

    // Rules untuk style
    style: {
        'casual': {
            items: ['Kaos Polos', 'Denim Jacket', 'Sneakers', 'Jeans', 'Hoodie', 'Kemeja Flanel'],
            tips: 'Gunakan kombinasi warna yang harmonis dan pilih bahan yang nyaman untuk aktivitas sehari-hari.'
        },
        'formal': {
            items: ['Kemeja Putih', 'Blazer', 'Celana Chino', 'Sepatu Formal', 'Tie', 'Dress Shirt'],
            tips: 'Pilih warna yang klasik seperti navy, hitam, atau abu-abu. Pastikan pakaian rapi dan pas di badan.'
        },
        'streetwear': {
            items: ['Oversized T-Shirt', 'Cargo Pants', 'Sneakers', 'Bucket Hat', 'Hoodie', 'Track Pants'],
            tips: 'Bebas berekspresi dengan warna dan pattern. Kombinasikan dengan aksesoris seperti topi dan tas.'
        },
        'elegant': {
            items: ['Blouse', 'Midi Dress', 'Heels', 'Blazer', 'Pearl Accessories', 'Silk Scarf'],
            tips: 'Pilih warna yang timeless dan bahan berkualitas. Perhatikan detail dan aksesoris yang elegan.'
        },
        'bohemian': {
            items: ['Maxi Dress', 'Kimono', 'Sandals', 'Wide Pants', 'Fringe Bag', 'Layering'],
            tips: 'Gunakan pattern dan warna earth tone. Kombinasikan dengan aksesoris natural seperti kayu atau batu.'
        }
    },

    // Rules untuk budget
    budget: {
        rendah: { max: 200000, kategori: 'Budget Friendly', rekomendasi: 'Fokus pada item basic seperti kaos polos, jeans, dan sneakers' },
        sedang: { max: 500000, kategori: 'Mid Range', rekomendasi: 'Bisa memilih item branded atau kualitas lebih baik' },
        tinggi: { max: 1000000, kategori: 'Premium', rekomendasi: 'Bisa investasi pada item premium dan aksesoris berkualitas' },
        unlimited: { max: Infinity, kategori: 'Luxury', rekomendasi: 'Bebas memilih item designer dan aksesoris mewah' }
    },

    // Rules tambahan untuk fitur lanjutan
    bodyShape: {
        pear: 'Pilih atasan yang menarik perhatian ke area bahu dan dada, dengan bawahan yang lebih gelap dan simple.',
        rectangle: 'Gunakan belt atau potongan yang memberi ilusi lekuk tubuh, seperti dress dengan pinggang tegas.',
        hourglass: 'Pilih outfit yang menonjolkan pinggang, seperti wrap dress atau atasan fit dengan high-waist bottom.',
        invertedTriangle: 'Seimbangkan bahu lebar dengan bawahan yang lebih bervolume, seperti wide leg pants atau A-line skirt.',
        apple: 'Gunakan atasan flowy dan V-neck, dengan bawahan yang lebih fit untuk menyeimbangkan siluet.'
    },

    occasion: {
        hangout: 'Gunakan outfit yang santai dan nyaman, seperti kaos, jeans, dan sneakers.',
        kampus: 'Pilih outfit yang rapi tapi tetap casual, seperti kemeja santai, celana jeans/chino, dan sepatu flat.',
        kondangan: 'Gunakan bahan yang sedikit mewah seperti satin atau brokat, dengan warna elegan.',
        meeting: 'Pilih warna netral dan potongan formal, seperti blazer dan kemeja.',
        travel: 'Prioritaskan kenyamanan, layering ringan, dan bahan yang mudah bergerak.',
        photoshoot: 'Pilih outfit yang fotogenik dengan kontras warna yang jelas dan detail menarik.',
        daily: 'Outfit basic sehari-hari yang mudah dipadupadankan dan tidak terlalu ribet.'
    },

    weather: {
        panas: 'Gunakan bahan breathable seperti katun atau linen, hindari layering berlebihan.',
        hujan: 'Pilih outer anti air atau hoodie, dan gunakan alas kaki yang tidak licin.',
        dingin: 'Gunakan layering seperti sweater, jaket, atau coat, dengan warna yang hangat.',
        berawan: 'Kamu bebas eksplor, tapi siapkan outer ringan jika suhu berubah.'
    },

    mood: {
        energetic: 'Pilih warna yang lebih cerah atau kontras untuk memantulkan energi kamu.',
        calm: 'Gunakan warna soft dan earth tone, dengan potongan yang simple dan clean.',
        bold: 'Berani bermain pattern, warna strong, atau statement piece seperti jaket atau sepatu.',
        elegant: 'Pilih siluet yang clean, bahan jatuh, dan aksesoris minimalis namun berkelas.',
        minimalist: 'Fokus pada warna netral, potongan basic, dan sedikit detail tetapi terlihat mahal.'
    },

    preferredClothing: {
        atasan: 'Fokus pada variasi atasan menarik seperti blouse, shirt, knit top, atau kaos graphic.',
        bawahan: 'Padukan beberapa jenis bawahan seperti jeans, wide pants, atau skirt sebagai fokus utama.',
        dress: 'Gunakan dress sebagai key piece, kemudian tambahkan outer atau aksesoris seperlunya.',
        outer: 'Jadikan outer (jaket, blazer, cardigan) sebagai statement utama dalam outfit.',
        set: 'Gunakan set outfit dengan warna/ pattern senada agar terlihat lebih rapi dan niat.',
        hijab: 'Perhatikan layering yang ramah hijab, panjang pakaian, serta paduan warna hijab & outfit.'
    },

    tone: {
        bold: 'Tone bold cocok dengan warna-warna kuat seperti merah, royal blue, emerald, atau hitam kontras.',
        soft: 'Tone soft/pastel cocok untuk look yang manis dan calm, gunakan warna lembut seperti baby blue, blush, dan lilac.',
        earthy: 'Tone earthy menggunakan earth tone seperti coklat, olive, terracotta, dan beige.',
        monochrome: 'Monochrome bermain di 1 keluarga warna (misalnya full navy/abu-abu) dengan variasi shade.',
        vibrant: 'Vibrant berfokus pada warna sangat cerah dan hidup, cocok untuk kamu yang ingin standout.'
    },

    gender: {
        wanita: 'Outfit akan lebih fokus ke siluet dan detail yang umum dipakai wanita.',
        pria: 'Outfit akan mengutamakan potongan maskulin dan simple.',
        unisex: 'Outfit akan cenderung netral dan bisa dipakai siapa saja.'
    },

    colorPreference: {
        Navy: 'Navy memberikan kesan elegan dan aman untuk hampir semua warna kulit.',
        Ruby: 'Ruby memberi statement kuat dan terlihat mewah.',
        Emerald: 'Emerald cocok untuk look yang classy dan sedikit misterius.',
        Beige: 'Beige memberi kesan soft, clean, dan mudah dipadukan.',
        Charcoal: 'Charcoal adalah alternatif hitam yang lebih lembut namun tetap keren.',
        Pastel: 'Warna pastel cocok untuk look yang lembut, imut, dan friendly.'
    }
};

// Outfit catalog berdasarkan style & level budget
const outfitCatalog = {
    casual: [
        {
            name: 'Soft Denim Everyday',
            description: 'Kaos fitted atau basic tee dipadukan dengan high-waist mom jeans dan sneakers putih.',
            level: 'rendah',
            price: 185000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Weekend Girly Casual',
            description: 'Cardigan ringan dengan inner tank top, straight jeans, dan sling bag kecil.',
            level: 'sedang',
            price: 365000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Smart Casual Combo',
            description: 'Knit sweater ringan, chino pants, dan tas selempang sleek.',
            level: 'tinggi',
            price: 720000,
            gender: 'pria',
            image: 'https://images.unsplash.com/photo-1482961674540-0b0e8363a005?auto=format&fit=crop&w=800&q=80'
        }
    ],
    formal: [
        {
            name: 'Essential Office Fit',
            description: 'Kemeja putih slim-fit, celana bahan, dan loafers klasik.',
            level: 'rendah',
            price: 230000,
            gender: 'pria',
            image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Boardroom Ready',
            description: 'Set blazer navy dengan kemeja biru muda dan tie minimalis.',
            level: 'sedang',
            price: 540000,
            gender: 'pria',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Executive Evening',
            description: 'Setelan hitam premium dengan dress shirt satin dan aksesoris metal.',
            level: 'tinggi',
            price: 980000,
            gender: 'pria',
            image: 'https://images.unsplash.com/photo-1503342250614-ca4407868a5b?auto=format&fit=crop&w=800&q=80'
        }
    ],
    streetwear: [
        {
            name: 'Urban Street Girl',
            description: 'Oversized tee dengan biker shorts, sneakers chunky, dan waist bag.',
            level: 'rendah',
            price: 210000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Monochrome Street Set',
            description: 'Set hoodie dan jogger warna senada dengan sneakers putih dan bucket hat.',
            level: 'sedang',
            price: 450000,
            gender: 'unisex',
            image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Statement Layering',
            description: 'Varsity jacket, graphic tee, ripped jeans, dan sneakers hype.',
            level: 'tinggi',
            price: 890000,
            gender: 'unisex',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        }
    ],
    elegant: [
        {
            name: 'Soft Classic',
            description: 'Blouse satin dengan pleated midi skirt dan kitten heels.',
            level: 'rendah',
            price: 275000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Evening Muse',
            description: 'Wrap dress pastel, blazer putih, dan clutch minimalis.',
            level: 'sedang',
            price: 560000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Editorial Chic',
            description: 'Silk dress, statement blazer, dan heels metalik.',
            level: 'tinggi',
            price: 1050000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1503342250614-ca4407868a5b?auto=format&fit=crop&w=800&q=80'
        }
    ],
    bohemian: [
        {
            name: 'Earthy Flow',
            description: 'Maxi dress motif tribal dengan sandal tali dan tas rotan.',
            level: 'rendah',
            price: 245000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Sunset Nomad',
            description: 'Kimono printed, wide pants linen, dan layer kalung etnik.',
            level: 'sedang',
            price: 480000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Festival Royalty',
            description: 'Dress crochet, boots ankle, dan aksesori feather.',
            level: 'tinggi',
            price: 930000,
            gender: 'wanita',
            image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09c65?auto=format&fit=crop&w=800&q=80'
        }
    ]
};

const budgetHierarchy = ['rendah', 'sedang', 'tinggi', 'unlimited'];
// ============================================
// FUNCTIONS
// ============================================

/**
 * Mendapatkan kategori budget berdasarkan nilai
 */
function getBudgetCategory(budget) {
    const budgetNum = parseInt(budget);
    
    if (budgetNum <= 200000) {
        return 'rendah';
    } else if (budgetNum <= 500000) {
        return 'sedang';
    } else if (budgetNum <= 1000000) {
        return 'tinggi';
    } else {
        return 'unlimited';
    }
}

/**
 * Format currency Rupiah
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

/**
 * Generate rekomendasi berdasarkan input
 */
function generateRecommendation(
    warnaKulit,
    style,
    budget,
    bodyShape,
    occasion,
    weather,
    mood,
    preferredClothing,
    colorPreferences,
    tone,
    gender
) {
    const recommendations = {
        warna: [],
        items: [],
        tips: '',
        budget: {},
        outfits: [],
        extraNotes: []
    };

    // Rule 1: Warna berdasarkan warna kulit
    if (knowledgeBase.warnaKulit[warnaKulit]) {
        recommendations.warna = knowledgeBase.warnaKulit[warnaKulit].warnaCocok;
    }

    // Rule 2: Items berdasarkan style
    if (knowledgeBase.style[style]) {
        recommendations.items = knowledgeBase.style[style].items;
        recommendations.tips = knowledgeBase.style[style].tips;
    }

    // Rule 3: Budget analysis
    const budgetCategory = getBudgetCategory(budget);
    if (knowledgeBase.budget[budgetCategory]) {
        recommendations.budget = {
            kategori: knowledgeBase.budget[budgetCategory].kategori,
            rekomendasi: knowledgeBase.budget[budgetCategory].rekomendasi,
            budget: budget
        };
    }

    // Rule 4: Outfit card recommendations (sementara tanpa filter gender)
    recommendations.outfits = getOutfitRecommendations(style, budgetCategory, gender);

    // Rule 5: Kombinasi khusus (Advanced Rules)
    if (warnaKulit === 'sawo-matang' && style === 'casual') {
        recommendations.tips += ' Untuk kulit sawo matang dengan style casual, coba kombinasi navy dengan mustard untuk look yang fresh!';
    }

    if (style === 'formal' && budgetCategory === 'rendah') {
        recommendations.items = recommendations.items.filter(item => 
            ['Kemeja Putih', 'Celana Chino', 'Sepatu Formal'].includes(item)
        );
        recommendations.tips += ' Untuk budget terbatas, fokus pada item essential yang bisa dipakai berulang kali.';
    }

    // Rule 6: Body shape notes
    if (bodyShape && knowledgeBase.bodyShape[bodyShape]) {
        recommendations.extraNotes.push(`Bentuk tubuh kamu: ${bodyShape.toUpperCase()} — ${knowledgeBase.bodyShape[bodyShape]}`);
    }

    // Rule 7: Occasion notes
    if (occasion && knowledgeBase.occasion[occasion]) {
        recommendations.extraNotes.push(`Untuk occasion ${occasion.toUpperCase()}: ${knowledgeBase.occasion[occasion]}`);
    }

    // Rule 8: Weather notes
    if (weather && knowledgeBase.weather[weather]) {
        recommendations.extraNotes.push(`Cuaca ${weather.toUpperCase()}: ${knowledgeBase.weather[weather]}`);
    }

    // Rule 9: Mood notes
    if (mood && knowledgeBase.mood[mood]) {
        recommendations.extraNotes.push(`Mood kamu (${mood.toUpperCase()}): ${knowledgeBase.mood[mood]}`);
    }

    // Rule 10: Preferred clothing influence
    if (preferredClothing && knowledgeBase.preferredClothing[preferredClothing]) {
        recommendations.extraNotes.push(`Fokus jenis outfit: ${preferredClothing.toUpperCase()} — ${knowledgeBase.preferredClothing[preferredClothing]}`);

        // Sedikit penyesuaian list items agar lebih relevan
        const keywordMap = {
            atasan: ['Kaos', 'Blouse', 'Kemeja', 'Shirt', 'T-Shirt'],
            bawahan: ['Jeans', 'Pants', 'Skirt', 'Chino'],
            dress: ['Dress'],
            outer: ['Jacket', 'Blazer', 'Cardigan', 'Coat', 'Outer'],
            set: ['Set', 'Suit'],
            hijab: ['Hijab', 'Tunic', 'Long Dress']
        };

        const keywords = keywordMap[preferredClothing] || [];
        if (keywords.length) {
            recommendations.items = [
                ...recommendations.items.filter(item => keywords.some(k => item.toLowerCase().includes(k.toLowerCase()))),
                ...recommendations.items.filter(item => !keywords.some(k => item.toLowerCase().includes(k.toLowerCase())))
            ];
        }
    }

    // Rule 11: Color preference influence
    if (Array.isArray(colorPreferences) && colorPreferences.length) {
        colorPreferences.forEach(color => {
            if (knowledgeBase.colorPreference[color]) {
                recommendations.extraNotes.push(`Warna favorit ${color.toUpperCase()}: ${knowledgeBase.colorPreference[color]}`);
            }
        });

        // Prioritaskan warna yang dipilih user
        const preferredSet = new Set(colorPreferences);
        const preferredColors = recommendations.warna.filter(w => preferredSet.has(w));
        const nonPreferredColors = recommendations.warna.filter(w => !preferredSet.has(w));
        recommendations.warna = [...preferredColors, ...nonPreferredColors];
    }

    // Rule 12: Tone style influence
    if (tone && knowledgeBase.tone[tone]) {
        recommendations.extraNotes.push(`Tone warna: ${tone.toUpperCase()} — ${knowledgeBase.tone[tone]}`);
    }

    // Rule 13: Gender notes
    if (gender && knowledgeBase.gender[gender]) {
        recommendations.extraNotes.push(`Kategori style: ${gender.toUpperCase()} — ${knowledgeBase.gender[gender]}`);
    }

    return recommendations;
}

/**
 * Ambil outfit recommendation berdasarkan style & budget category & gender
 */
function getOutfitRecommendations(style, budgetCategory, gender) {
    const catalog = outfitCatalog[style] || [];
    if (!catalog.length) return [];

    const currentIndex = budgetHierarchy.indexOf(budgetCategory);
    const budgetFiltered = catalog.filter(
        outfit => budgetHierarchy.indexOf(outfit.level) <= currentIndex
    );

    // Jika gender dipilih, jangan pernah fallback ke katalog full yang tidak sesuai gender
    if (gender) {
        const genderFiltered = budgetFiltered.filter(
            outfit => outfit.gender === gender || outfit.gender === 'unisex'
        );

        if (genderFiltered.length) {
            return genderFiltered.slice(0, 3);
        }

        const unisexOnly = budgetFiltered.filter(outfit => outfit.gender === 'unisex');
        if (unisexOnly.length) {
            return unisexOnly.slice(0, 3);
        }

        // Tidak ada outfit yang cocok dengan gender + budget → biarkan kosong
        return [];
    }

    // Jika gender tidak dipilih, boleh fallback ke katalog full
    const resultSource = budgetFiltered.length ? budgetFiltered : catalog;
    return resultSource.slice(0, 3);
}

/**
 * Label untuk badge budget
 */
function getBudgetLabel(level) {
    const labelMap = {
        rendah: 'Budget',
        sedang: 'Mid Range',
        tinggi: 'Premium',
        unlimited: 'Luxury'
    };
    return labelMap[level] || 'Style';
}

/**
 * Display hasil rekomendasi
 */
function displayRecommendation(recommendations) {
    const resultContainer = document.getElementById('resultContainer');
    const warnaResult = document.getElementById('warnaResult');
    const itemResult = document.getElementById('itemResult');
    const outfitResult = document.getElementById('outfitResult');
    const tipsResult = document.getElementById('tipsResult');
    const extraResult = document.getElementById('extraResult');
    const budgetResult = document.getElementById('budgetResult');

    // Tampilkan container
    resultContainer.classList.remove('hidden');

    // Display warna
    warnaResult.innerHTML = '';
    recommendations.warna.forEach(warna => {
        const colorItem = document.createElement('div');
        colorItem.className = 'result-item';
        colorItem.style.background = getColorCode(warna);
        colorItem.style.color = getContrastColor(warna);
        colorItem.textContent = warna;
        warnaResult.appendChild(colorItem);
    });

    // Display items
    itemResult.innerHTML = '';
    recommendations.items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'result-item';
        itemElement.textContent = item;
        itemResult.appendChild(itemElement);
    });

    // Display outfit cards
    if (outfitResult) {
        outfitResult.innerHTML = '';
        if (!recommendations.outfits.length) {
            outfitResult.innerHTML = '<p class="result-tips">Belum ada outfit yang cocok. Coba sesuaikan style atau budget.</p>';
        } else {
            recommendations.outfits.forEach(outfit => {
                const card = document.createElement('div');
                card.className = 'outfit-card';
                card.innerHTML = `
                    <div class="outfit-body">
                        <div class="outfit-title">${outfit.name}</div>
                        <div class="outfit-desc">${outfit.description}</div>
                        <div class="outfit-meta">
                            <span class="outfit-badge">${getBudgetLabel(outfit.level)}</span>
                            <span class="outfit-price">${formatCurrency(outfit.price)}</span>
                        </div>
                    </div>
                `;
                outfitResult.appendChild(card);
            });
        }
    }

    // Display tips
    tipsResult.innerHTML = `<p>${recommendations.tips}</p>`;

    // Display extra notes
    if (extraResult) {
        if (!recommendations.extraNotes.length) {
            extraResult.innerHTML = '<p>Tidak ada preferensi tambahan yang dipilih. Kamu bisa mengisi Body Shape, Occasion, Cuaca, Mood, dan Jenis Pakaian Favorit untuk hasil yang lebih personal.</p>';
        } else {
            extraResult.innerHTML = '<ul>' + recommendations.extraNotes.map(note => `<li>${note}</li>`).join('') + '</ul>';
        }
    }

    // Display budget
    budgetResult.innerHTML = `
        <div style="margin-bottom: 0.5rem;">
            <strong>Kategori:</strong> ${recommendations.budget.kategori}
        </div>
        <div style="margin-bottom: 0.5rem;">
            <strong>Budget:</strong> ${formatCurrency(recommendations.budget.budget)}
        </div>
        <div>
            <strong>Rekomendasi:</strong> ${recommendations.budget.rekomendasi}
        </div>
    `;

    // Scroll to result
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Get color code untuk display
 */
function getColorCode(warna) {
    const colorMap = {
        'Navy': '#001f3f',
        'Pastel Pink': '#ffb3ba',
        'Mint Green': '#baffc9',
        'Lavender': '#bae1ff',
        'Beige': '#f5f5dc',
        'Soft Blue': '#add8e6',
        'Olive': '#808000',
        'Mustard': '#ffdb58',
        'Terracotta': '#e2725b',
        'Burgundy': '#800020',
        'Forest Green': '#228b22',
        'Cream': '#fffdd0',
        'Camel': '#c19a6b',
        'Warm Brown': '#8b4513',
        'Gold': '#ffd700',
        'Orange': '#ffa500',
        'Red': '#ff0000',
        'Bold Colors': '#ff6b6b',
        'Vibrant Red': '#dc143c',
        'Royal Blue': '#4169e1',
        'Emerald Green': '#50c878',
        'Purple': '#800080'
    };
    return colorMap[warna] || '#e5e7eb';
}

/**
 * Get contrast color untuk text
 */
function getContrastColor(warna) {
    const darkColors = ['Navy', 'Burgundy', 'Forest Green', 'Warm Brown', 'Royal Blue', 'Purple', 'Vibrant Red'];
    return darkColors.includes(warna) ? '#ffffff' : '#000000';
}

/**
 * Reset form
 */
function resetForm() {
    document.getElementById('recommendationForm').reset();
    document.getElementById('resultContainer').classList.add('hidden');
    document.getElementById('recommendationForm').scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// EVENT LISTENERS
// ============================================

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('recommendationForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const warnaKulit = document.getElementById('warnaKulit').value;
            const style = document.getElementById('style').value;
            const budget = document.getElementById('budget').value;
            const bodyShape = document.getElementById('bodyShape').value;
            const occasion = document.getElementById('occasion').value;
            const weather = document.getElementById('weather').value;
            const mood = document.getElementById('mood').value;
            const preferredClothing = document.getElementById('preferredClothing').value;
            const tone = document.getElementById('tone').value;
            const gender = document.getElementById('gender').value;

            const colorPreferenceNodes = document.querySelectorAll('input[name="colorPreference"]:checked');
            const colorPreferences = Array.from(colorPreferenceNodes).map(node => node.value);

            // Validate field wajib
            if (!warnaKulit || !style || !budget) {
                alert('Mohon lengkapi minimal Warna Kulit, Style, dan Budget!');
                return;
            }

            // Generate recommendation
            const recommendations = generateRecommendation(
                warnaKulit,
                style,
                budget,
                bodyShape,
                occasion,
                weather,
                mood,
                preferredClothing,
                colorPreferences,
                tone,
                gender
            );

            // Display result
            displayRecommendation(recommendations);
        });
    }
});

// Smooth scroll untuk navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.step-card, .about-card, .result-container');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

