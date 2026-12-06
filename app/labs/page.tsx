import Link from "next/link";

export default function Labs() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Ietisha Vinod Rathod</h3>
      <h2>Labs</h2>
      <ul>
        <li><a id="wd-toc-book-link" href="/book/ch1">Chapter 1</a></li>
        <li id="wd-lab1-link"><Link href="/labs/lab1">Lab 1</Link></li>
        <li><Link href="/labs/lab2">Lab 2</Link></li>
        <li><Link href="/labs/lab3">Lab 3</Link></li>
        <li id="wd-lab4-link"><Link href="/labs/lab4">Lab 4</Link></li>
        <li><Link href="/labs/lab5">Lab 5</Link></li>
        <li><Link href="/labs/lab6">Lab 6</Link></li>
        <li><a id="wd-github" href="https://github.com/ietishaa/webdev-client" target="_blank" rel="noreferrer">GitHub repo</a></li>
        <li><a href="https://github.com/ietishaa/webdev-server-ch6" target="_blank" rel="noreferrer">Server GitHub repo</a></li>
        <li><a href="https://webdev-server-ch6-zr4k.onrender.com" target="_blank" rel="noreferrer">Server root URL</a></li>
      </ul>
    </div>
  );
}