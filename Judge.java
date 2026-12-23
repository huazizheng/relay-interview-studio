import java.util.*;
class Judge {
 public static void main(String[] args) {
    Random r=new Random(27);
    int passed=0;
    String first="";
    for(int n=0;n<400;n++){
        String[][] rows=new String[n%50][3];
        int k=1+r.nextInt(6),w=1+r.nextInt(12);
        for(String[] a:rows){
            a[0]="user"+r.nextInt(5);
            a[1]="svc"+r.nextInt(4);
            a[2]=""+(r.nextInt(30)+(n%7==0?999999971:0));
        }
        Map<String,String> favorites=new HashMap<>();
        Map<String,Integer> best=new HashMap<>(),streaks=new HashMap<>();
        Set<String> hits=new TreeSet<>();
        for(String[] a:rows){
            int count=0,in=0;
            Set<Integer> seen=new HashSet<>();
            for(String[] b:rows) if(a[0].equals(b[0])){
                if(a[1].equals(b[1])) count++;
                int minute=Integer.parseInt(b[2]);
                seen.add(minute);
                int d=minute-Integer.parseInt(a[2]);
                if(d>=0&&d<w) in++;
            }
            if(count>best.getOrDefault(a[0],0)){
                best.put(a[0],count);
                favorites.put(a[0],a[1]);
            }
            if(in>=k) hits.add(a[0]);
            int t=Integer.parseInt(a[2]),len=0;
            while(seen.contains(t+len))len++;
            streaks.merge(a[0],len,Math::max);
        }
        Object expected=new Object[]{favorites,new ArrayList<>(hits),streaks}[INDEX_HERE];
        Object actual=CALL_HERE;
        if(expected.equals(actual))passed++;
        else if(first.isEmpty())first="Case "+(n+1)+"\nExpected "+expected+"\nReceived "+actual;
    }
    if(!first.isEmpty())System.out.println(first);
    System.out.println(passed+" / 400 passed");
 }
}
