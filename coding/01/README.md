# Round 1 · Service activity

You receive a list of service requests. Each row is [userId, service, minute]. The first two fields are nonempty, case-sensitive strings. The third is a decimal integer from 0 through 1,000,000,000. Rows may arrive in any order. Identical rows count as separate requests. There are at most 100,000 rows. All inputs are valid.

## Part 1

For each user, return their most frequently requested service. Break ties by choosing the service that appears first for that user in the original input, regardless of timestamp. The order of map entries does not matter.

    [amy, pay, 80]
    [bob, search, 5]
    [amy, view, 10]
    [amy, view, 11]
    [amy, pay, 90]

Expected result is {amy=pay, bob=search}. Amy used each service twice. Her first row was for pay.

Explain your approach aloud, implement favorite in Solution.java, and run your own tests. Discuss time and space complexity. Open Part 2 only after your first solution works.

Run from this directory with `java Solution.java`.
