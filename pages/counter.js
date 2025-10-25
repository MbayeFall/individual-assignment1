import NavMenu from "../components/NavMenu";
import Counter from "../components/Counter";
import Toggle from "../components/Toggle";

export default function CounterPage() {
  return (
    <div>
      <NavMenu />
      <Counter title="Counter Component" />
      {/* Setting the value of the two props to "Active and Inactive when calling the Toggle function" */}
      <Toggle onLabel="Active" offLabel="Inactive" />
    </div>
  );
}

