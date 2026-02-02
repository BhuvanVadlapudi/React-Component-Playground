import { useState } from "react";
import styles from "./index.module.css";

const NAMES = [
  "Rahul Sharma",
  "Ramesh Kumar",
  "Anurag Verma",
  "Rohit Singh",
  "Suresh Reddy",
  "Harish Patel",
  "Anand Prakash",
  "Karan Malhotra",
  "Arjun Mehta",
  "Vikas Choudhary",
  "Amitabh Bachchan",
  "Sanjay Dutt",
  "Vivek Oberoi",
  "Abhishek Kumar Singh",
  "Manish Rajput",
  "Deepak Yadav",
  "Nitin Agarwal",
  "Pankaj Mishra",
  "Ravi Shankar",
  "Sunil Gavaskar",
  "Sachin Ramesh Tendulkar",
  "Virat Kohli",
  "Rohit Gurunath Sharma",
  "KL Rahul",
  "Hardik Himanshu Pandya",
  "Ravindra Jadeja",
  "Shubman Gill",
  "Yuzvendra Chahal",
  "Jasprit Bumrah",
  "Mohammed Shami",
  "Ishant Sharma",
  "Shreyas Santosh Iyer",
  "Rishabh Pant",
  "Suryakumar Ashok Yadav",
  "Tilak Varma",
  "Axar Patel",
  "Washington Sundar",
  "Prithvi Shaw",
  "Mayank Agarwal",
  "Hanuma Vihari",
  "Cheteshwar Pujara",
  "Ajinkya Rahane",
  "Umesh Kumar Yadav",
  "Kuldeep Yadav",
  "Bhuvneshwar Kumar",
  "Mohit Sharma",
  "Varun Chakravarthy",
  "Avesh Khan",
  "Arshdeep Singh",
  "Shivam Dube",
  "Nitish Rana",
  "Rinku Singh",
  "Yashasvi Jaiswal",
  "Ishan Kishan",
  "Devdutt Padikkal",
  "Sanju Samson",
  "Rahul Tripathi",
  "Abhinav Manohar",
  "Shahbaz Ahmed",
  "Deepak Chahar",
  "Navdeep Saini",
  "Umran Malik",
  "Chetan Sakariya",
  "Prasidh Krishna",
  "Mukesh Kumar",
  "Rajesh Khanna",
  "Aamir Hussain Khan",
  "Salman Salim Khan",
  "Shah Rukh Khan",
  "Hrithik Roshan",
  "Ranbir Kapoor",
  "Ranveer Singh Bhavnani",
  "Ayushmann Khurrana",
  "Vicky Kaushal",
  "Rajkummar Rao",
  "Pankaj Tripathi",
  "Nawazuddin Siddiqui",
  "Manoj Bajpayee",
  "Irfan Alam Khan",
  "Kay Kay Menon",
  "Anil Kapoor",
  "Boney Kapoor",
  "Sanjay Kapoor",
  "Siddharth Malhotra",
  "Varun Dhawan",
  "Tiger Shroff",
  "Kartik Aaryan Tiwari",
  "Akshay Hari Om Bhatia",
  "Ajay Veer Singh Devgn",
  "Sunny Deol",
  "Bobby Deol",
  "Dharmendra Singh Deol",
  "R Madhavan",
  "Sidharth Shukla",
  "Kunal Kemmu",
  "Farhan Akhtar",
  "Zoya Akhtar",
  "Reema Kagti",
  "Imtiaz Ali",
  "Anubhav Sinha",
  "Karan Johar",
  "Rohit Shetty",
  "Sandeep Reddy Vanga",
  "Rajamouli Koduri Srisaila Sri Rajamouli",
];

function SearchList() {
  const [query, setQuery] = useState("");

  const filteredNames = NAMES.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  );

  const highlightText = (text, search) => {
    if (!search) return text;

    const parts = text.split(new RegExp(`(${search})`, "gi"));

    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <strong key={index}>{part}</strong>
      ) : (
        part
      ),
    );
  };

  return (
    <div className={styles.container}>
      <h1>
        Search <strong>Names</strong>
      </h1>
      <input
        type="text"
        placeholder="Search names..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.input}
      />

      {query !== "" && (
        <div className={styles.count}>{filteredNames.length} results found</div>
      )}

      {filteredNames.length === 0 ? (
        <div className={styles.empty}>No matches found</div>
      ) : (
        <ul className={styles.list}>
          {filteredNames.map((name, index) => (
            <li key={index} className={styles.item}>
              {highlightText(name, query)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchList;
