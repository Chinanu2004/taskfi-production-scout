import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Clear existing data
  console.log('🧹 Clearing existing data...')
  await prisma.$transaction([
    prisma.jobView.deleteMany(),
    prisma.walletTransaction.deleteMany(),
    prisma.uploadedFile.deleteMany(),
    prisma.notification.deleteMany(),
    prisma.review.deleteMany(),
    prisma.payment.deleteMany(),
    prisma.message.deleteMany(),
    prisma.jobApplication.deleteMany(),
    prisma.job.deleteMany(),
    prisma.gig.deleteMany(),
    prisma.category.deleteMany(),
    prisma.user.deleteMany(),
    prisma.platformStats.deleteMany(),
  ])

  // Create categories
  console.log('📂 Creating categories...')
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Smart Contract Development',
        description: 'Solidity, Rust, and smart contract development services',
        icon: '🔧',
      },
    }),
    prisma.category.create({
      data: {
        name: 'DeFi Development',
        description: 'Decentralized finance protocol development',
        icon: '💰',
      },
    }),
    prisma.category.create({
      data: {
        name: 'NFT Development',
        description: 'NFT marketplace and collection development',
        icon: '🎨',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Web3 Frontend',
        description: 'React, Next.js, and Web3 frontend development',
        icon: '🖥️',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Tokenomics',
        description: 'Token economics and distribution strategy',
        icon: '📊',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Blockchain Architecture',
        description: 'Scalable blockchain infrastructure design',
        icon: '🏗️',
      },
    }),
    prisma.category.create({
      data: {
        name: 'DAO Development',
        description: 'Decentralized autonomous organization tools',
        icon: '🏛️',
      },
    }),
    prisma.category.create({
      data: {
        name: 'GameFi Development',
        description: 'Blockchain gaming and play-to-earn mechanics',
        icon: '🎮',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Web3 Security',
        description: 'Smart contract auditing and security consulting',
        icon: '🔒',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Metaverse Development',
        description: 'Virtual world and metaverse platform development',
        icon: '🌐',
      },
    }),
  ])

  // Create admin user
  console.log('👑 Creating admin user...')
  const adminUser = await prisma.user.create({
    data: {
      walletAddress: 'AdminTaskFi1111111111111111111111111111111',
      name: 'TaskFi Admin',
      username: 'admin',
      bio: 'Platform administrator for TaskFi',
      role: 'ADMIN',
      isVerified: true,
      categories: ['smart-contract', 'defi', 'security'],
      rating: 5.0,
      avatarUrl: '/avatars/admin.png',
    },
  })

  // Create sample freelancers
  console.log('👨‍💻 Creating sample freelancers...')
  const freelancers = await Promise.all([
    prisma.user.create({
      data: {
        walletAddress: 'Freelancer1111111111111111111111111111111',
        name: 'Alex Chen',
        username: 'alexchen',
        bio: 'Senior Solana developer with 5+ years experience in DeFi protocols',
        role: 'FREELANCER',
        isVerified: true,
        categories: ['smart-contract', 'defi', 'security'],
        rating: 4.8,
        totalEarned: 25000,
        avatarUrl: '/avatars/smart-contract-dev.png',
      },
    }),
    prisma.user.create({
      data: {
        walletAddress: 'Freelancer2222222222222222222222222222222',
        name: 'Sarah Kim',
        username: 'sarahkim',
        bio: 'Full-stack Web3 developer specializing in React and Solana',
        role: 'FREELANCER',
        isVerified: true,
        categories: ['web3-frontend', 'nft', 'metaverse'],
        rating: 4.9,
        totalEarned: 18000,
        avatarUrl: '/avatars/web3-ui-designer.png',
      },
    }),
    prisma.user.create({
      data: {
        walletAddress: 'Freelancer3333333333333333333333333333333',
        name: 'Marcus Rodriguez',
        username: 'marcusrod',
        bio: 'GameFi expert with experience in Unity and blockchain integration',
        role: 'FREELANCER',
        isVerified: true,
        categories: ['gamefi', 'nft', 'metaverse'],
        rating: 4.7,
        totalEarned: 12000,
        avatarUrl: '/avatars/gamefi-designer.png',
      },
    }),
  ])

  // Create sample hirers
  console.log('👔 Creating sample hirers...')
  const hirers = await Promise.all([
    prisma.user.create({
      data: {
        walletAddress: 'Hirer1111111111111111111111111111111111',
        name: 'TechCorp Inc',
        username: 'techcorp',
        bio: 'Leading Web3 startup building the future of decentralized finance',
        role: 'HIRER',
        isVerified: true,
        categories: ['defi', 'smart-contract'],
        rating: 4.5,
        totalSpent: 35000,
        avatarUrl: '/avatars/defi-trader.png',
      },
    }),
    prisma.user.create({
      data: {
        walletAddress: 'Hirer2222222222222222222222222222222222',
        name: 'Metaverse Studios',
        username: 'metaversestudios',
        bio: 'Creating immersive virtual worlds and metaverse experiences',
        role: 'HIRER',
        isVerified: true,
        categories: ['metaverse', 'gamefi', 'nft'],
        rating: 4.6,
        totalSpent: 28000,
        avatarUrl: '/avatars/metaverse-dev.png',
      },
    }),
  ])

  // Create sample jobs
  console.log('💼 Creating sample jobs...')
  const jobs = await Promise.all([
    prisma.job.create({
      data: {
        title: 'DeFi Lending Protocol Smart Contract Development',
        description: 'We need a senior Solana developer to build a lending protocol with features like collateral management, interest rate calculation, and liquidation mechanisms.',
        requirements: ['Rust', 'Solana', 'Anchor Framework', 'DeFi protocols'],
        budget: 15000,
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        isUrgent: true,
        tags: ['defi', 'lending', 'smart-contract', 'solana'],
        hirerId: hirers[0].id,
        categoryId: categories[0].id, // Smart Contract Development
        views: 45,
        applicantCount: 3,
      },
    }),
    prisma.job.create({
      data: {
        title: 'NFT Marketplace Frontend Development',
        description: 'Looking for a React developer to build a modern NFT marketplace with features like minting, trading, and gallery views.',
        requirements: ['React', 'Next.js', 'Web3.js', 'NFT standards'],
        budget: 8000,
        deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days
        isUrgent: false,
        tags: ['nft', 'marketplace', 'frontend', 'react'],
        hirerId: hirers[1].id,
        categoryId: categories[3].id, // Web3 Frontend
        views: 32,
        applicantCount: 2,
      },
    }),
    prisma.job.create({
      data: {
        title: 'GameFi Token Economics Design',
        description: 'Need a tokenomics expert to design the economic model for our play-to-earn game, including token distribution and inflation mechanisms.',
        requirements: ['Tokenomics', 'GameFi', 'Economic modeling', 'Token design'],
        budget: 5000,
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
        isUrgent: false,
        tags: ['gamefi', 'tokenomics', 'token-design'],
        hirerId: hirers[1].id,
        categoryId: categories[4].id, // Tokenomics
        views: 28,
        applicantCount: 1,
      },
    }),
  ])

  // Create sample gigs
  console.log('🎯 Creating sample gigs...')
  const gigs = await Promise.all([
    prisma.gig.create({
      data: {
        title: 'Smart Contract Audit & Security Review',
        description: 'Comprehensive security audit of your Solana smart contracts with detailed report and recommendations.',
        deliverables: ['Security audit report', 'Vulnerability assessment', 'Code review', 'Recommendations'],
        packages: [
          {
            name: 'Basic Audit',
            price: 2000,
            description: 'Basic security review and vulnerability scan',
            deliveryTime: 7,
            features: ['Code review', 'Basic vulnerability scan', 'Summary report']
          },
          {
            name: 'Professional Audit',
            price: 5000,
            description: 'Comprehensive audit with detailed analysis',
            deliveryTime: 14,
            features: ['Full code review', 'Penetration testing', 'Detailed report', 'Remediation guidance']
          }
        ],
        gallery: ['/gigs/audit-sample-1.png', '/gigs/audit-sample-2.png'],
        tags: ['security', 'audit', 'smart-contract', 'solana'],
        freelancerId: freelancers[0].id,
        categoryId: categories[8].id, // Web3 Security
        viewCount: 156,
        orderCount: 12,
        rating: 4.9,
      },
    }),
    prisma.gig.create({
      data: {
        title: 'Web3 Frontend Development',
        description: 'Custom React/Next.js frontend development for Web3 applications with wallet integration and modern UI/UX.',
        deliverables: ['Responsive frontend', 'Wallet integration', 'Modern UI/UX', 'Documentation'],
        packages: [
          {
            name: 'Basic Frontend',
            price: 3000,
            description: 'Basic React frontend with wallet connection',
            deliveryTime: 10,
            features: ['Responsive design', 'Wallet integration', 'Basic UI components']
          },
          {
            name: 'Premium Frontend',
            price: 8000,
            description: 'Full-featured frontend with advanced features',
            deliveryTime: 21,
            features: ['Advanced UI/UX', 'Multiple wallet support', 'Real-time updates', 'Mobile optimization']
          }
        ],
        gallery: ['/gigs/frontend-sample-1.png', '/gigs/frontend-sample-2.png'],
        tags: ['frontend', 'react', 'nextjs', 'web3'],
        freelancerId: freelancers[1].id,
        categoryId: categories[3].id, // Web3 Frontend
        viewCount: 203,
        orderCount: 18,
        rating: 4.8,
      },
    }),
  ])

  // Create sample job applications
  console.log('📝 Creating sample job applications...')
  await Promise.all([
    prisma.jobApplication.create({
      data: {
        coverLetter: 'I have extensive experience in DeFi protocol development and have successfully delivered similar lending protocols. My expertise in Rust and Solana makes me the perfect fit for this project.',
        proposedBudget: 14000,
        estimatedDays: 25,
        attachments: ['/applications/portfolio.pdf', '/applications/resume.pdf'],
        freelancerId: freelancers[0].id,
        jobId: jobs[0].id,
      },
    }),
    prisma.jobApplication.create({
      data: {
        coverLetter: 'I specialize in React and Web3 frontend development. I have built several NFT marketplaces and can deliver a high-quality, user-friendly interface.',
        proposedBudget: 7500,
        estimatedDays: 18,
        attachments: ['/applications/portfolio.pdf'],
        freelancerId: freelancers[1].id,
        jobId: jobs[1].id,
      },
    }),
  ])

  // Create platform stats
  console.log('📊 Creating platform stats...')
  await prisma.platformStats.create({
    data: {
      totalUsers: 6, // admin + 3 freelancers + 2 hirers
      totalFreelancers: 3,
      totalHirers: 2,
      totalJobs: 3,
      totalGigs: 2,
      totalTransactions: 0,
      totalVolume: 0,
    },
  })

  console.log('✅ Database seeding completed successfully!')
  console.log(`📈 Created ${categories.length} categories`)
  console.log(`👥 Created ${freelancers.length + hirers.length + 1} users (including admin)`)
  console.log(`💼 Created ${jobs.length} jobs`)
  console.log(`🎯 Created ${gigs.length} gigs`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })