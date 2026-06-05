async function main() {

  const CarbonRegistry =
    await ethers.getContractFactory("CarbonRegistry");

  const contract =
    await CarbonRegistry.deploy();

  await contract.waitForDeployment();

  console.log(
    "Contract deployed to:",
    await contract.getAddress()
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });