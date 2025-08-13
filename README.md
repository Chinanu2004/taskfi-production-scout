# TaskFi - Decentralized Freelance Marketplace on Solana

TaskFi is a modern, decentralized freelance marketplace built on Solana blockchain. It connects Web3 freelancers with hirers through secure escrow payments, smart contracts, and a premium user experience.

## 🚀 Features

- **Wallet-based Authentication** - Secure Solana wallet integration
- **Smart Contract Escrow** - Secure payment handling with USDC
- **Role-based Access** - Separate dashboards for freelancers, hirers, and admins
- **Real-time Messaging** - Built-in chat system for project communication
- **File Management** - Secure file upload and sharing
- **Dispute Resolution** - Built-in dispute handling and resolution
- **Analytics Dashboard** - Comprehensive platform analytics
- **Mobile Responsive** - Modern UI/UX optimized for all devices

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15, React 18, TypeScript
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (via Supabase)
- **Blockchain**: Solana, Anchor Framework
- **Authentication**: NextAuth.js with wallet signatures
- **Styling**: Tailwind CSS, Radix UI
- **Real-time**: Pusher
- **File Storage**: Supabase Storage

### Smart Contracts
- **Escrow Program**: Handles secure payment escrow
- **USDC Integration**: Native USDC token support
- **Dispute Resolution**: Automated dispute handling

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Solana CLI tools
- Anchor Framework
- A Solana wallet (Phantom, Solflare, etc.)

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone https://github.com/Chinanu2004/taskfi-production-scout.git
cd taskfi-production-scout
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
bun install
```

### 3. Environment Setup
```bash
cp .env.example .env.local
```

Fill in your environment variables in `.env.local`:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/taskfi_db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Solana
NEXT_PUBLIC_SOLANA_NETWORK="devnet"
NEXT_PUBLIC_SOLANA_RPC_URL="https://api.devnet.solana.com"

# Supabase (for file storage)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Pusher (for real-time features)
NEXT_PUBLIC_PUSHER_APP_ID="your-app-id"
NEXT_PUBLIC_PUSHER_KEY="your-key"
NEXT_PUBLIC_PUSHER_SECRET="your-secret"
NEXT_PUBLIC_PUSHER_CLUSTER="us2"
```

### 4. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with sample data
npm run db:seed
```

### 5. Smart Contract Deployment

#### Deploy to Devnet
```bash
# Build the program
cd programs/taskfi-escrow
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Update program ID in lib/escrow.ts
```

#### Deploy to Mainnet
```bash
# Switch to mainnet
anchor deploy --provider.cluster mainnet
```

### 6. Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🗄️ Database Schema

### Core Entities
- **Users**: Freelancers, hirers, and admins
- **Jobs**: Project postings by hirers
- **Gigs**: Service offerings by freelancers
- **Applications**: Job applications and proposals
- **Payments**: Escrow and payment records
- **Messages**: Real-time communication
- **Reviews**: User feedback and ratings

### Relationships
- Users can post jobs (hirers) or apply to jobs (freelancers)
- Freelancers can create gigs with multiple pricing tiers
- Payments are held in escrow until project completion
- Messages are tied to specific jobs for context

## 🔐 Security Features

- **Wallet Authentication**: Cryptographically secure wallet-based login
- **Role-based Access Control**: Granular permissions based on user roles
- **Rate Limiting**: API rate limiting to prevent abuse
- **Input Validation**: Comprehensive input validation with Zod
- **SQL Injection Protection**: Prisma ORM prevents SQL injection
- **XSS Protection**: Content Security Policy headers
- **CSRF Protection**: Built-in CSRF protection with NextAuth

## 🚀 Deployment

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Docker Deployment
```bash
# Build image
docker build -t taskfi .

# Run container
docker run -p 3000:3000 taskfi
```

### Environment Variables for Production
Make sure to set all required environment variables in your production environment:

- `DATABASE_URL`: Production PostgreSQL connection
- `NEXTAUTH_SECRET`: Strong secret key
- `NEXT_PUBLIC_SOLANA_NETWORK`: "mainnet-beta" for production
- `NEXT_PUBLIC_SOLANA_RPC_URL`: Production RPC endpoint
- All Supabase and Pusher credentials

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/signin` - Wallet authentication
- `POST /api/auth/signout` - Sign out

### Job Endpoints
- `GET /api/jobs` - List jobs with filtering
- `POST /api/jobs` - Create new job
- `GET /api/jobs/[id]` - Get job details
- `PUT /api/jobs/[id]` - Update job
- `DELETE /api/jobs/[id]` - Delete job

### Payment Endpoints
- `POST /api/payments/escrow` - Create escrow payment
- `POST /api/payments/release` - Release payment
- `POST /api/payments/dispute` - Initiate dispute

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/check-username` - Check username availability

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run e2e tests
npm run test:e2e
```

## 📈 Monitoring

### Error Tracking
- Sentry integration for error monitoring
- Structured logging with Pino
- Performance monitoring

### Analytics
- Google Analytics integration
- Custom event tracking
- User behavior analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.taskfi.com](https://docs.taskfi.com)
- **Discord**: [discord.gg/taskfi](https://discord.gg/taskfi)
- **Email**: support@taskfi.com
- **Twitter**: [@TaskFiApp](https://twitter.com/TaskFiApp)

## 🔄 Roadmap

- [ ] Multi-chain support (Ethereum, Polygon)
- [ ] Advanced dispute resolution with DAO governance
- [ ] AI-powered job matching
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with popular Web3 tools
- [ ] Automated payment scheduling
- [ ] Advanced reputation system

## 🙏 Acknowledgments

- Solana Foundation for blockchain infrastructure
- Anchor Framework for smart contract development
- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- All contributors and early adopters

---

**Built with ❤️ by the TaskFi Team**