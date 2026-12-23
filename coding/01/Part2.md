# Follow-up · Traffic bursts

Using the same input format, return all users who made at least k requests across any services in some interval [t, t + width). Return each qualifying user once in ascending lexicographic order. Both k and width are positive integers at most 100,000. The input can be empty.

With k = 3 and width = 10, minutes 10, 10, 19 qualify. Minutes 10, 11, 20 do not.

Implement bursts in Solution.java. Show one test of your own and discuss the complexity. What would change if events were supplied in chronological order?
