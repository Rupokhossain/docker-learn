# ১. ডকারের ভেতর Node.js সহ একটি হালকা Linux সিস্টেম নেওয়া
FROM node:20-slim

# ২. ডকারের ভেতরে /app নামের একটি ফোল্ডারে ঢোকা
WORKDIR /app

# ৩. আগে package.json কপি করে ডিপেন্ডেন্সি ইনস্টল করা
COPY package*.json ./
RUN npm install

# ৪. Prisma ফাইলগুলো কপি করে ডকারের Linux-এর জন্য Prisma Client তৈরি করা
COPY prisma ./prisma/
COPY prisma.config.ts ./
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" npx prisma generate

# ৫. বাকি সব কোড (যেমন index.js) কপি করা
COPY . .

# ৬. অ্যাপটি ৩০০০ পোর্টে চলবে তা জানানো
EXPOSE 3000

# ৭. কন্টেইনার চালু হলে এই কমান্ড দিয়ে সার্ভার অন হবে
CMD ["npm", "start"]