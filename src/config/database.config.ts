export const getMongoUri = () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/content_aggregator';
  return uri;
};