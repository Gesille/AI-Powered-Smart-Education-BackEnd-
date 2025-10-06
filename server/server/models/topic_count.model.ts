import mongoose, { Schema, Document } from 'mongoose';

interface ITopicCount extends Document {
  topic: string;
  count: number;
}

const topicCountSchema = new Schema<ITopicCount>({
  topic: { type: String, unique: true, required: true },
  count: { type: Number, required: true },
}, { timestamps: true });

const TopicCount = mongoose.model<ITopicCount>('TopicCount', topicCountSchema);
export default TopicCount;
