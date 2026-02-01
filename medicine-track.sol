// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Pharma {
    address public admin;

    mapping(address => bool) public isFactory;
    mapping(address => bool) public isTruck;
    mapping(address => bool) public isWarehouse;
    mapping(address => bool) public isPharmacy;

    constructor() {
        admin = msg.sender;
    }

    function addFactory(address _add) public {
        require(admin == msg.sender, "Only admin");
        isFactory[_add] = true;
    }

    function addTruck(address _add) public {
        require(admin == msg.sender, "Only admin");
        isTruck[_add] = true;
    }

    function addWarehouse(address _add) public {
        require(admin == msg.sender, "Only admin");
        isWarehouse[_add] = true;
    }

    function addPharmacy(address _add) public {
        require(admin == msg.sender, "Only admin");
        isPharmacy[_add] = true;
    }

    event ProductCreated(uint256 productId, address factory);
    event ProductMoved(
        uint256 productId,
        string place,
        address by,
        string role
    );
    event ProductVerified(uint256 productId, address verifier, string role);

    struct Product {
        string drugName;
        address company;
        uint256 manufacturingTime;
        uint256 expiryDate;
        address warehouseConfirmedBy;
        address pharmacyConfirmedBy;
    }

    struct Movement {
        string place;
        address confirmedBy;
        uint256 time;
        string role;
    }

    Product[] public products;
    mapping(uint256 => Movement[]) public movementHistory;

    function createProduct(
        string memory _drugName,
        uint256 _expiryDate
    ) public {
        require(isFactory[msg.sender], "Not a Factory");
        products.push(
            Product({
                drugName: _drugName,
                company: msg.sender,
                manufacturingTime: block.timestamp,
                expiryDate: block.timestamp + (_expiryDate * 1 days),
                warehouseConfirmedBy: address(0),
                pharmacyConfirmedBy: address(0)
            })
        );
        emit ProductCreated(products.length - 1, msg.sender);
    }

    function dropAtWarehouse(
        uint256 _productId,
        string memory _placeName
    ) public {
        require(isTruck[msg.sender], "Not a truck");
        require(
            products[_productId].expiryDate >= block.timestamp,
            "Its expired"
        );
        movementHistory[_productId].push(
            Movement(_placeName, msg.sender, block.timestamp, "Truck")
        );
    }

    function confirmWarehouse(
        uint256 _productId,
        string memory _wareHousePlace
    ) public returns (bool) {
        require(isWarehouse[msg.sender], "Not a warehouse");
        require(
            products[_productId].expiryDate >= block.timestamp,
            "Its expired"
        );
        Movement memory lastMove = movementHistory[_productId][
            movementHistory[_productId].length - 1
        ];
        bool matched = keccak256(abi.encodePacked(lastMove.place)) ==
            keccak256(abi.encodePacked(_wareHousePlace));
        if (matched) {
            products[_productId].warehouseConfirmedBy = msg.sender;
            movementHistory[_productId].push(
                Movement(
                    _wareHousePlace,
                    msg.sender,
                    block.timestamp,
                    "Warehouse"
                )
            );
            emit ProductVerified(_productId, msg.sender, "Warehouse");
        }
        return matched;
    }

    function confirmPharmacy(
        uint256 _productId,
        string memory _pharmaPlace
    ) public {
        require(isPharmacy[msg.sender], "Not a pharmacy");
        require(
            products[_productId].expiryDate >= block.timestamp,
            "Its expired"
        );
        products[_productId].pharmacyConfirmedBy = msg.sender;
        movementHistory[_productId].push(
            Movement(_pharmaPlace, msg.sender, block.timestamp, "Pharmacy")
        );
    }

    function getProduct(
        uint256 _productId
    )
        public
        view
        returns (string memory, address, uint256, uint256, address, address)
    {
        Product memory p = products[_productId];
        return (
            p.drugName,
            p.company,
            p.manufacturingTime,
            p.expiryDate,
            p.warehouseConfirmedBy,
            p.pharmacyConfirmedBy
        );
    }

    function getMovementHistory(
        uint256 _productId
    ) public view returns (Movement[] memory) {
        return movementHistory[_productId];
    }
}
