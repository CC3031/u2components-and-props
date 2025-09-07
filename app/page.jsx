import Image from "next/image";
import Header from "./header";
import Body from "./body";
import Footer from "./footer";

export default function Home() {
  return (
    <div className="header-div">
      <Header/>
      <Body
        person="/guts.jpg"
        description="The Black Swordsman, the former captain of the Raiders of the Band of the Hawk, and the struggler."
      />
      <Body
        person="/serpico.jpg"
        description="Half-brother of lady Farnese, chosen by Sylphs to bear their cloak."
      />
      <Body
        person="/skullknight.jpg"
        description="Ancient King Gaiseric, whom also tread the life of a struggler. The original bearer of the berserker armor."
      />
      <Footer/>
    </div>
  );
}
