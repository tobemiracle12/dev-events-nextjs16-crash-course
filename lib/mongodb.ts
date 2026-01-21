import mongoose from 'mongoose'

// Define the MongoDB connection URI from environment variables
const MONGODB_URI: string = process.env.MONGODB_URI!

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  )
}

// Define the cache type for better type safety
type MongooseCache = {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

// Extend the global object to include a mongoose cache for connection reuse
declare global {
  var mongoose: MongooseCache | undefined
}

// Initialize the cached connection object if it doesn't exist
if (!global.mongoose) {
  global.mongoose = { conn: null, promise: null }
}

let cached = global.mongoose

/**
 * Connects to the MongoDB database using Mongoose.
 * Caches the connection to prevent multiple connections during development hot reloads.
 * @returns A promise that resolves to the Mongoose instance.
 */
async function connectToDatabase(): Promise<typeof mongoose> {
  // Return the cached connection if it already exists
  if (cached.conn) {
    return cached.conn
  }

  // If no connection promise exists, create one
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Disable mongoose buffering
    }

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        return mongooseInstance
      })
  }

  try {
    // Await the connection promise and cache the result
    cached.conn = await cached.promise
  } catch (e) {
    // Reset the promise on error to allow retrying
    cached.promise = null
    throw e
  }

  return cached.conn!
}

export default connectToDatabase
