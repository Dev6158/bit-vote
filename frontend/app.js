const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
  "function vote(uint candidateIndex)",
  "function getCandidates() view returns (tuple(string name,uint voteCount)[])"
];

let provider;
let signer;
let contract;

async function connectWallet() {

  if (!window.ethereum) {
    alert("MetaMask not detected");
    return;
  }

  // Request accounts
  await window.ethereum.request({ method: "eth_requestAccounts" });

  // Force switch to Hardhat network (chainId 31337)
  await window.ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x7A69" }]
  });

  provider = new ethers.providers.Web3Provider(window.ethereum);
  signer = provider.getSigner();
  contract = new ethers.Contract(contractAddress, abi, signer);

  alert("Wallet connected");
}

async function vote(index){

  try {

    const tx = await contract.vote(index)

    await tx.wait()

    alert("Vote recorded!")

  } catch (error) {

    alert("You have already voted!")

  }

}

async function getResults() {

  const candidates = await contract.getCandidates();

  let text = "";

  candidates.forEach(c => {
    text += c.name + " : " + Number(c.voteCount) + " votes<br>";
  });

  document.getElementById("results").innerHTML = text;
}