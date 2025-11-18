const { ethers } = require("hardhat");
const { expect } = require("chai");

describe("MyToken", function () {
  it("Deploy & check initial supply", async function () {
    const [owner, user1] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    const initialSupply = ethers.parseEther("1000");

    const token = await MyToken.deploy(initialSupply);
    await token.waitForDeployment();

    // Kiểm tra tổng nguồn cung
    expect(await token.totalSupply()).to.equal(initialSupply);

    // Kiểm tra owner được mint token
    const ownerBalance = await token.balanceOf(owner.address);
    expect(ownerBalance).to.equal(initialSupply);

    // Kiểm tra transfer hoạt động
    await token.transfer(user1.address, ethers.parseEther("100"));
    const user1Balance = await token.balanceOf(user1.address);

    expect(user1Balance).to.equal(ethers.parseEther("100"));
  });
});
