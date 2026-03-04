import { ethers } from "hardhat";

async function main() {
  const [signer] = await ethers.getSigners();

  const tx = await signer.sendTransaction({
    to: "0x4f8089d46Cfe2be4c9F2EC586D6DD560D063C252",
    value: ethers.parseEther("10"),
  });

  await tx.wait();

  console.log("Sent 10 ETH to MetaMask:", tx.hash);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});