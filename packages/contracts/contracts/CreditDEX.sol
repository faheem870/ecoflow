// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CreditDEX is Ownable {
    IERC721 public creditNFT;
    IERC20 public stablecoin;
    uint256 public feeBps = 250; // 2.5%

    struct Listing {
        address seller;
        uint256 price;
        bool active;
    }

    mapping(uint256 => Listing) public listings;
    uint256[] public activeListingIds;

    event Listed(uint256 indexed tokenId, address seller, uint256 price);
    event Sold(uint256 indexed tokenId, address buyer, uint256 price);
    event Delisted(uint256 indexed tokenId);

    constructor(address _creditNFT, address _stablecoin) Ownable(msg.sender) {
        creditNFT = IERC721(_creditNFT);
        stablecoin = IERC20(_stablecoin);
    }

    function list(uint256 tokenId, uint256 price) external {
        require(creditNFT.ownerOf(tokenId) == msg.sender, "Not owner");
        require(price > 0, "Price must be > 0");
        creditNFT.transferFrom(msg.sender, address(this), tokenId);
        listings[tokenId] = Listing(msg.sender, price, true);
        activeListingIds.push(tokenId);
        emit Listed(tokenId, msg.sender, price);
    }

    function buy(uint256 tokenId) external {
        Listing storage l = listings[tokenId];
        require(l.active, "Not listed");
        uint256 fee = (l.price * feeBps) / 10000;
        stablecoin.transferFrom(msg.sender, l.seller, l.price - fee);
        stablecoin.transferFrom(msg.sender, owner(), fee);
        creditNFT.transferFrom(address(this), msg.sender, tokenId);
        l.active = false;
        emit Sold(tokenId, msg.sender, l.price);
    }

    function delist(uint256 tokenId) external {
        Listing storage l = listings[tokenId];
        require(l.seller == msg.sender, "Not seller");
        require(l.active, "Not active");
        creditNFT.transferFrom(address(this), msg.sender, tokenId);
        l.active = false;
        emit Delisted(tokenId);
    }

    function setFee(uint256 _feeBps) external onlyOwner {
        require(_feeBps <= 1000, "Max 10%");
        feeBps = _feeBps;
    }
}
