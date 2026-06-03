// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Cross-Chain Yield Aggregator v2
contract YieldAggregator {
    address public admin;
    mapping(address => uint256) public userYield;

    event YieldClaimed(address indexed user, uint256 amount);

    constructor() {
        admin = msg.sender;
    }

    function claimYield(uint256 amount) external {
        require(userYield[msg.sender] >= amount, "Insufficient yield");
        userYield[msg.sender] -= amount;
        emit YieldClaimed(msg.sender, amount);
    }

    function updateYield(address user, uint256 amount) external {
        require(msg.sender == admin, "Only admin");
        userYield[user] += amount;
    }
}