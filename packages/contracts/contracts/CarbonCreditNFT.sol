// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CarbonCreditNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    struct CreditData {
        uint256 tonnes;        // CO2 tonnes offset
        string projectId;      // off-chain project reference
        address verifier;      // who verified
        uint256 verifiedAt;
        bool retired;
    }

    mapping(uint256 => CreditData) public credits;

    event CreditMinted(uint256 indexed tokenId, string projectId, uint256 tonnes, address verifier);
    event CreditRetired(uint256 indexed tokenId, address retiredBy);

    constructor() ERC721("EcoFlow Carbon Credit", "ECOCC") Ownable(msg.sender) {}

    function mintCredit(
        address to,
        string calldata projectId,
        uint256 tonnes,
        string calldata uri
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        credits[tokenId] = CreditData(tonnes, projectId, msg.sender, block.timestamp, false);
        emit CreditMinted(tokenId, projectId, tonnes, msg.sender);
        return tokenId;
    }

    function retire(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        require(!credits[tokenId].retired, "Already retired");
        credits[tokenId].retired = true;
        emit CreditRetired(tokenId, msg.sender);
    }

    function totalMinted() external view returns (uint256) {
        return _nextTokenId;
    }

    // Overrides
    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
