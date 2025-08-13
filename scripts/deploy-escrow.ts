import { Connection, Keypair, PublicKey, sendAndConfirmTransaction, Transaction } from '@solana/web3.js'
import { Program, AnchorProvider, web3, BN } from '@project-serum/anchor'
import * as fs from 'fs'
import * as path from 'path'

// Load the program IDL
const idl = require('../target/idl/taskfi_escrow.json')

async function deployEscrow() {
  // Setup connection
  const connection = new Connection(process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com', 'confirmed')
  
  // Load deployer keypair
  const deployerKeypair = Keypair.fromSecretKey(
    Buffer.from(JSON.parse(fs.readFileSync(process.env.SOLANA_KEYPAIR_PATH || '~/.config/solana/id.json', 'utf-8')))
  )
  
  // Create provider
  const provider = new AnchorProvider(connection, { publicKey: deployerKeypair.publicKey, signTransaction: (tx) => Promise.resolve(tx) }, {
    commitment: 'confirmed',
  })
  
  // Generate program ID
  const programId = new PublicKey('EscrowTaskFi1111111111111111111111111111111')
  
  // Create program instance
  const program = new Program(idl, programId, provider)
  
  console.log('Deploying TaskFi Escrow Program...')
  console.log('Program ID:', programId.toString())
  console.log('Deployer:', deployerKeypair.publicKey.toString())
  
  try {
    // Deploy the program
    const deployTx = new Transaction()
    
    // Add deployment instruction
    deployTx.add(
      web3.SystemProgram.createAccount({
        fromPubkey: deployerKeypair.publicKey,
        newAccountPubkey: programId,
        space: 8192, // Adjust based on your program size
        lamports: await connection.getMinimumBalanceForRentExemption(8192),
        programId: web3.SystemProgram.programId,
      })
    )
    
    // Send deployment transaction
    const signature = await sendAndConfirmTransaction(connection, deployTx, [deployerKeypair])
    
    console.log('✅ Escrow program deployed successfully!')
    console.log('Transaction signature:', signature)
    console.log('Program ID:', programId.toString())
    
    // Save deployment info
    const deploymentInfo = {
      programId: programId.toString(),
      deployer: deployerKeypair.publicKey.toString(),
      signature,
      timestamp: new Date().toISOString(),
      network: process.env.NEXT_PUBLIC_SOLANA_NETWORK || 'devnet'
    }
    
    fs.writeFileSync(
      path.join(__dirname, '../deployment-info.json'),
      JSON.stringify(deploymentInfo, null, 2)
    )
    
    console.log('📝 Deployment info saved to deployment-info.json')
    
  } catch (error) {
    console.error('❌ Deployment failed:', error)
    process.exit(1)
  }
}

// Run deployment
deployEscrow().catch(console.error)