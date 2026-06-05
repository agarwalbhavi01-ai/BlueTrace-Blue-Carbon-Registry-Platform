// SPDX-License-Identifier: MIT

pragma solidity ^0.8.24;

contract CarbonRegistry {

    struct Project {
        string projectName;
        string location;
        string ecosystemType;
        uint256 carbonEstimate;
        bool verified;
    }

    Project[] public projects;

    function addProject(
        string memory _projectName,
        string memory _location,
        string memory _ecosystemType,
        uint256 _carbonEstimate
    ) public {

        projects.push(
            Project(
                _projectName,
                _location,
                _ecosystemType,
                _carbonEstimate,
                false
            )
        );
    }

    function verifyProject(uint256 _index) public {
        projects[_index].verified = true;
    }

    function getProjects() public view returns (Project[] memory) {
        return projects;
    }
}