// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MerchantPayment is Ownable {
    IERC20 public stablecoin;
    uint256 public carbonTaxBps = 200; // 2% carbon tax

    struct Merchant {
        bool registered;
        uint256 totalReceived;
        uint256 totalCarbonTax;
    }

    mapping(address => Merchant) public merchants;
    address public carbonTreasury;

    event MerchantRegistered(address indexed merchant);
    event PaymentProcessed(address indexed from, address indexed merchant, uint256 amount, uint256 carbonTax);

    constructor(address _stablecoin, address _carbonTreasury) Ownable(msg.sender) {
        stablecoin = IERC20(_stablecoin);
        carbonTreasury = _carbonTreasury;
    }

    function registerMerchant() external {
        merchants[msg.sender] = Merchant(true, 0, 0);
        emit MerchantRegistered(msg.sender);
    }

    function pay(address merchant, uint256 amount) external {
        require(merchants[merchant].registered, "Not registered");
        uint256 tax = (amount * carbonTaxBps) / 10000;
        uint256 net = amount - tax;
        stablecoin.transferFrom(msg.sender, merchant, net);
        stablecoin.transferFrom(msg.sender, carbonTreasury, tax);
        merchants[merchant].totalReceived += net;
        merchants[merchant].totalCarbonTax += tax;
        emit PaymentProcessed(msg.sender, merchant, amount, tax);
    }

    function setCarbonTaxBps(uint256 _bps) external onlyOwner {
        require(_bps <= 1000, "Max 10%");
        carbonTaxBps = _bps;
    }

    function setCarbonTreasury(address _treasury) external onlyOwner {
        carbonTreasury = _treasury;
    }
}
