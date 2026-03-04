import hre from "hardhat";

async function main() {

  const { ethers } = await hre.network.connect();

  const Voting = await ethers.getContractFactory("Voting");

  const voting = await Voting.deploy();   // ← correct

  await voting.waitForDeployment();

  console.log("Voting contract deployed to:", await voting.getAddress());

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});