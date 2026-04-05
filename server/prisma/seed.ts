import { prisma } from "../src/lib/prisma";
import { faker } from "@faker-js/faker";
import { $Enums } from "../src/generated/prisma/client";
import * as argon2 from "argon2"; 

async function main() {
  console.log("Seeding 10 users with hashed passwords...");

  const users = await Promise.all(
    Array.from({ length: 10 }).map(async () => {

      const hashedPassword = await argon2.hash("123"); 

      return {
        full_name: faker.person.fullName(),
        email: faker.internet.email(),
        password: hashedPassword, 
        avatar: faker.image.avatar(),
        role: faker.helpers.enumValue($Enums.Role),
        status: faker.helpers.enumValue($Enums.Status),
      };
    })
  );

  await prisma.user.createMany({ data: users });
  console.log("Successfully seeded 10 secure users.");
}

main()
  .catch((e) => { console.error(e); })
  .finally(async () => { await prisma.$disconnect(); });
