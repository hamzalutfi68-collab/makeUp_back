const {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

// Provide fallback values for initialization to prevent initialization crashes
const region = process.env.BUCKET_REGION || "us-east-1";
const accessKeyId = process.env.ACCESS_KEY || "dummy-access-key";
const secretAccessKey = process.env.SECRET_ACCESS_KEY || "dummy-secret-key";

const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

const uploadToS3 = async (file) => {
  const fileName = Date.now() + "-" + file.originalname;
  // If S3 is not configured, we don't upload to S3 (or we could save locally, but we maintain the original logic)
  if (!process.env.BUCKET_NAME || process.env.BUCKET_NAME === "dummy_bucket_name") {
    return fileName;
  }
  const comand = new PutObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    Key: fileName,
    Body: file.buffer,
    ContentType: file.mimetype,
  });
  await s3Client.send(comand);
  return fileName;
};

const getFileUrl = async (fileName) => {
  if (!fileName) return "";
  
  // If it's already a full URL (like unsplash images), return it as is
  if (
    fileName.startsWith("http://") || 
    fileName.startsWith("https://") || 
    fileName.startsWith("/")
  ) {
    return fileName;
  }

  // Fallback if S3 is not configured
  if (!process.env.BUCKET_NAME || process.env.BUCKET_NAME === "dummy_bucket_name") {
    return `/public/uploads/${fileName}`;
  }

  try {
    const command = new GetObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: fileName,
    });
    return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
  } catch (error) {
    console.error("Error signing S3 URL:", error);
    return `/public/uploads/${fileName}`;
  }
};

module.exports = { uploadToS3, getFileUrl };

