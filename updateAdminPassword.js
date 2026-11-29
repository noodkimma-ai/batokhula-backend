require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();
async function main(){
    const admin = await prisma.user.findUnique({
  where: {
    email: "admin@batokhula.com"
  }
});

if (!admin) {
  throw new Error("Admin account not found!");
}

const hashedPassword = await bcrypt.hash(
  process.env.ADMIN_PASSWORD,
  10
);

await prisma.user.update({
  where: {
    email: "admin@batokhula.com"
  },
  data: {
    password: hashedPassword
  }
});

console.log("Admin password updated successfully!");
}

main()
  .catch((error) => {
    console.error("Error updating admin password:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });