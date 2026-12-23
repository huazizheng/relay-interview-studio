class Judge {
    public static void main(String[] args) {
        int passed = 0;
        for (int i = 0; i < 400; i++) {
            String[][] rows = new String[i][1];
            int result = CALL_HERE;
            if (result == i) passed++;
        }
        System.out.println(passed + " / 400 passed");
    }
}
