import { Schema, model } from 'mongoose';

const TOTAL_ID = 'total';
const INITIAL_COUNT = 5070;

const musicServedSchema = new Schema({
  _id: { type: String, required: true },
  count: { type: Number, required: true },
}, { collection: 'music_served', versionKey: false });

const MusicServed = model('MusicServed', musicServedSchema);

export async function initializeMusicServed(): Promise<void> {
  // Seed the aggregate once, preserving any plays recorded by earlier instances.
  await MusicServed.updateOne(
    { _id: TOTAL_ID },
    { $setOnInsert: { count: INITIAL_COUNT } },
    { upsert: true },
  ).exec();
}

export async function getMusicServedTotal(): Promise<number> {
  const counter = await MusicServed.findById(TOTAL_ID).lean().orFail().exec();
  return counter.count;
}

export async function incrementMusicServed(): Promise<void> {
  await MusicServed.updateOne({ _id: TOTAL_ID }, { $inc: { count: 1 } }).orFail().exec();
}
