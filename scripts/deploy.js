const { ethers } = require("hardhat");
const { expect } = require("chai");

async function main() {
  const MyToken = await ethers.getContractFactory("MyToken");
  const initialSupply = ethers.parseEther("1000000");

  const token = await MyToken.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("MyToken deployed to:", await token.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
