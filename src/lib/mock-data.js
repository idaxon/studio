/**
 * Mock Data - Yashvi Mishra Design Studio
 * 
 * B2B Textile Industry Platform
 * Surface Design | Licensing | Custom Development
 */

// Product Categories for B2B
export const productCategories = [
    {
        id: 'cat-scarves',
        title: 'Printed Scarves',
        handle: 'printed-scarves',
        subtitle: 'Textile-Ready Artworks',
        description: 'Designed for fashion and textile labels seeking original surface design.',
        industryFeatures: [
            'Suitable for silk, modal, cotton, wool',
            'Seamless repeat engineering available',
            'Custom colorways possible',
            'Private-label & brand-ready',
            'Delivered at 600 DPI'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&h=1000&fit=crop',
            altText: 'Hand-painted printed scarf designs',
        },
    },
    {
        id: 'cat-journals',
        title: 'Journals',
        handle: 'journals',
        subtitle: 'Print-Application Samples',
        description: 'Studio merchandise and brand storytelling objects for export-quality stationery.',
        industryFeatures: [
            'Artwork adaptability for various formats',
            'Custom covers available',
            'White-label availability',
            'Print-ready files included',
            'Export-quality production'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&h=1000&fit=crop',
            altText: 'Artisan journals with hand-painted covers',
        },
    },
    {
        id: 'cat-small-products',
        title: 'Small Products',
        handle: 'small-products',
        subtitle: 'Licensing-Ready Designs',
        description: 'Art objects, accessories, and gifting items for boutique retail merchandise.',
        industryFeatures: [
            'Limited edition availability',
            'Seasonal collections',
            'Custom development for brands',
            'Capsule collection ready',
            'Licensing options available'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&h=1000&fit=crop',
            altText: 'Curated small products and art objects',
        },
    },
];

// Industry target audiences
export const designedForAudiences = [
    'Fashion Brands',
    'Textile Mills',
    'Lifestyle Labels',
    'Export Houses',
    'Boutique Collections',
    'Sourcing Teams'
];

// Products showcase
export const mockProducts = [
    {
        id: 'prod-1',
        title: 'Botanical Silk Print',
        handle: 'botanical-silk-print',
        category: 'Printed Scarves',
        description: 'Hand-painted botanical motifs translated into production-ready textile artwork.',
        specifications: [
            'Suitable for textile production',
            'Delivered at 600 DPI',
            'Seamless repeat available',
            'Licensing & customization options'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=800&fit=crop',
            altText: 'Botanical silk print design',
            width: 600,
            height: 800,
        },
    },
    {
        id: 'prod-2',
        title: 'Abstract Flow Series',
        handle: 'abstract-flow-series',
        category: 'Printed Scarves',
        description: 'Fluid brushwork patterns engineered for seamless textile application.',
        specifications: [
            'Suitable for textile production',
            'Delivered at 600 DPI',
            'Seamless repeat available',
            'Licensing & customization options'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=600&h=800&fit=crop',
            altText: 'Abstract flow pattern design',
            width: 600,
            height: 800,
        },
    },
    {
        id: 'prod-3',
        title: 'Studio Journal Collection',
        handle: 'studio-journal-collection',
        category: 'Journals',
        description: 'Signature artwork covers showcasing studio design sensibility.',
        specifications: [
            'Custom covers available',
            'White-label options',
            'Print-ready files included',
            'Export-quality production'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=800&fit=crop',
            altText: 'Artisan journal with hand-painted cover',
            width: 600,
            height: 800,
        },
    },
    {
        id: 'prod-4',
        title: 'Artisan Object Series',
        handle: 'artisan-object-series',
        category: 'Small Products',
        description: 'Limited edition art objects for boutique retail and brand collaborations.',
        specifications: [
            'Limited edition availability',
            'Custom development possible',
            'Licensing options available',
            'Seasonal collection ready'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop',
            altText: 'Artisan objects and accessories',
            width: 600,
            height: 800,
        },
    },
    {
        id: 'prod-5',
        title: 'Heritage Motif Print',
        handle: 'heritage-motif-print',
        category: 'Printed Scarves',
        description: 'Traditional Indian motifs reimagined for contemporary textile markets.',
        specifications: [
            'Suitable for textile production',
            'Delivered at 600 DPI',
            'Seamless repeat available',
            'Licensing & customization options'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop',
            altText: 'Heritage motif textile design',
            width: 600,
            height: 800,
        },
    },
    {
        id: 'prod-6',
        title: 'Capsule Gift Set',
        handle: 'capsule-gift-set',
        category: 'Small Products',
        description: 'Curated gifting collection for brand partnerships and retail.',
        specifications: [
            'Limited edition pieces',
            'Custom branding available',
            'Capsule collection format',
            'Private-label ready'
        ],
        image: {
            url: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&h=800&fit=crop',
            altText: 'Capsule gift collection',
            width: 600,
            height: 800,
        },
    },
];

// Journal posts - industry focused
export const mockJournalPosts = [
    {
        id: 'post-1',
        title: 'The Art of Slow Design in Textile Production',
        excerpt: 'In an industry driven by speed, we choose intention. Each brushstroke carries centuries of tradition, translated into production-ready surface designs for global markets.',
        slug: 'art-of-slow-design-textile',
        date: '2024-12-15',
        image: {
            url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop',
            altText: 'Artist hand-painting textile design',
        },
    },
    {
        id: 'post-2',
        title: 'From Studio to Production: Our Design Process',
        excerpt: 'How hand-painted artwork transforms into seamless repeats, custom colorways, and production-ready files for textile manufacturers worldwide.',
        slug: 'studio-to-production',
        date: '2024-11-28',
        image: {
            url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
            altText: 'Textile production process',
        },
    },
];

export const mockInstagramImages = [
    {
        id: 'ig-1',
        url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop',
        altText: 'Studio work in progress',
    },
    {
        id: 'ig-2',
        url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop',
        altText: 'Hand painting process',
    },
    {
        id: 'ig-3',
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        altText: 'Textile details',
    },
    {
        id: 'ig-4',
        url: 'https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=400&h=400&fit=crop',
        altText: 'Finished products',
    },
    {
        id: 'ig-5',
        url: 'https://images.unsplash.com/photo-1524222717473-730000096953?w=400&h=400&fit=crop',
        altText: 'Studio atmosphere',
    },
    {
        id: 'ig-6',
        url: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop',
        altText: 'Design inspiration',
    },
];

export const studioContent = {
    manifesto: {
        title: 'Studio Manifesto',
        quote: '"We believe in the beauty of imperfection, the poetry of the hand-made, and the quiet power of slow design."',
        body: `At Yashvi Design Studio, every creation begins with a gesture—a single brushstroke that carries centuries of tradition and a moment of pure intention.

We are a hand-painted textile and surface design studio, born in India and crafted for the world. Our work celebrates the human trace: the subtle variations, the organic rhythms, and the soulful imperfections that only human hands can create.

In a world racing toward automation, we choose to pause. To breathe. To let each design emerge at its own pace, honoring the materials, the craft, and the story each piece carries within.`,
    },
    industryStatement: {
        title: 'Working With Industry',
        body: `Yashvi Mishra Design Studio collaborates with fashion houses, textile manufacturers, and lifestyle labels to translate hand-painted artwork into production-ready surface designs. The studio offers original prints, seamless repeat engineering, and adaptable design systems tailored for the global textile industry.`,
        services: [
            'Original surface design licensing',
            'Seamless repeat engineering',
            'Custom colorway development',
            'Private-label collaborations',
            'Production-ready file delivery'
        ]
    },
    process: [
        {
            step: '01',
            title: 'The Gesture',
            description: 'Every design begins with a single mark—intuitive, organic, alive. Our artists work directly with brush and paint, allowing the hand to speak.',
        },
        {
            step: '02',
            title: 'The Capture',
            description: 'We photograph and digitize each original artwork, preserving every nuance of texture, color, and character for faithful reproduction.',
        },
        {
            step: '03',
            title: 'The Translation',
            description: 'Hand-painted designs are carefully translated onto textiles and surfaces, creating products that carry the warmth of human touch.',
        },
    ],
    workWithStudio: {
        title: 'Work With The Studio',
        subtitle: 'Licensing • Custom Development • Private-Label',
        options: [
            {
                title: 'Request Line Sheet',
                description: 'Access our complete collection of production-ready designs.',
                cta: 'Request Access'
            },
            {
                title: 'Discuss Licensing',
                description: 'Explore licensing options for your brand or product line.',
                cta: 'Start Conversation'
            },
            {
                title: 'Custom Development',
                description: 'Commission exclusive designs tailored to your requirements.',
                cta: 'Explore Options'
            }
        ]
    }
};
