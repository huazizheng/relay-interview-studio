import java.util.*;
class Check {
    static void check(Object result, Object expected) {
        if (!expected.equals(result)) throw new AssertionError("Expected "+expected+" but got "+result);
    }
    public static void main(String[] args) {
        Random r = new Random(27);
        for (int n=0;n<400;n++) {
            String[][] rows=new String[n%50][3];
            int k=1+r.nextInt(6), w=1+r.nextInt(12);
            for (String[] a:rows) {
                a[0]="user"+r.nextInt(5);
                a[1]="svc"+r.nextInt(4);
                a[2]=""+r.nextInt(30);
            }
            Map<String,String> f=new HashMap<>();
            Map<String,Integer> best=new HashMap<>();
            Set<String> hits=new TreeSet<>();
            for(String[] a:rows) {
                int count=0, in=0;
                for(String[] b:rows) if(a[0].equals(b[0])) {
                    if(a[1].equals(b[1])) count++;
                    int d=Integer.parseInt(b[2])-Integer.parseInt(a[2]);
                    if(d>=0 && d<w) in++;
                }
                if(count>best.getOrDefault(a[0],0)) {
                    best.put(a[0],count);
                    f.put(a[0],a[1]);
                }
                if(in>=k) hits.add(a[0]);
            }
            check(Solution.favorite(Arrays.stream(rows).map(String[]::clone).toArray(String[][]::new)),f);
            if(args.length==0) check(Solution.bursts(rows,k,w),new ArrayList<>(hits));
        }
        System.out.println("Passed 400 cases");
    }
}
