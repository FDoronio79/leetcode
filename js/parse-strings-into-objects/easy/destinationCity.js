/**
 You are given the array paths, where paths[i] = [cityAi, cityBi] means there exists a direct path going from cityAi to cityBi. Return the destination city, that is, the city without any path outgoing to another city.

It is guaranteed that the graph of paths forms a line without any loop, therefore, there will be exactly one destination city.

 

Example 1:

Input:
const paths = [["London", "New York"], ["New York", "Lima"], ["Lima", "Sao Paulo"]];

Output: "Sao Paulo" 
Explanation: Starting at "London" city you will reach "Sao Paulo" city which is the destination city. Your trip consist of: "London" -> "New York" -> "Lima" -> "Sao Paulo".
Example 2:

Input:
const paths = [["B", "C"], ["D", "B"], ["C", "A"]];

Output: "A"
Explanation: All possible trips are: 
"D" -> "B" -> "C" -> "A". 
"B" -> "C" -> "A". 
"C" -> "A". 
"A". 
Clearly the destination city is "A".
Example 3:

Input:
const paths = [["A", "Z"]];

Output: "Z"
 

Constraints:

1 <= paths.length <= 100
paths[i].length == 2
1 <= cityAi.length, cityBi.length <= 10
cityAi != cityBi
All strings consist of lowercase and uppercase English letters and the space character.
 */
/**
 * @param {string[][]} paths
 * @return {string}
 */
const destCity = function(paths) {
    // Space and time of O(n) look up in a set is O(1) add to a Set is O(n)
    // create a set to keep track of source cities
    // iterate over paths to get the source city
    // add source city to set
    // iterate of paths again to get destination city
    // if sources does not have destination city return it
    const sources = new Set();

    for (const path of paths) {
        const sourceCity = path[0];
        sources.add(sourceCity);
    }

    for (const path of paths) {
        const destinationCity = path[1];
        if (!(sources.has(destinationCity))) {
            return destCity;
        }
    }
};

const paths = [["London", "New York"], ["New York", "Lima"], ["Lima", "Sao Paulo"]];

console.log(destCity(paths));