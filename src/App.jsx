import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import { Fruit } from "./components/Fruit";
import { CapitalizeWords } from "./mapping/CapitalizeWords";
import { RenderFromData } from "./mapping/RenderFromData";
import { EvensOnly } from "./filtering/EvensOnly";
import { PreFilter } from "./filtering/PreFilter";
import { SumNumbers } from "./reducing/SumNumbers";
import { CountOccurences } from "./reducing/CountOccurences";
import { ConditionalRender } from "./mapping/ConditionalRender";
import { DoubleNumbers } from "./mapping/DoubleNumbers";
import { FormatPrices } from "./mapping/FormatPrices";
import { RenderFruitList } from "./mapping/FruitList";
import { FullNames } from "./mapping/FullNames";
import { RankedList } from "./mapping/RankedList";
import { RenderNumbers } from "./mapping/RenderNumbers";
import { RenderObjects } from "./mapping/RenderObjects";
import { AdminsOnly } from "./filtering/AdminsOnly";
import { CaseInsensitive } from "./filtering/CaseInsensitive";
import { EmptyState } from "./filtering/EmptyState";
import { LongWordsOnly } from "./filtering/LongWordsOnly";
import { MultipleConditions } from "./filtering/MultipleConditions";
import { PriceGreaterThan20 } from "./filtering/PriceGreaterThan20";
import { SearchSimulation } from "./filtering/SearchSimulation";
import { CartTotal } from "./reducing/CartTotal";
import { CountItems } from "./reducing/CountItems";
import { GroupUsers } from "./reducing/GroupUsers";
import { LookUp } from "./reducing/LookUp";
import { Stats } from "./reducing/Stats";
import { SumPrices } from "./reducing/SumPrices";

// import { Fruit } from "./components/Fruit";
// component
function App() {
  // html

  const cars = [{ name: "BMW", color: "red" }, "Honda", "Toyota"];

  return (
    <>
      {/* mapping */}
      <RenderFruitList />
      <RenderNumbers />
      <CapitalizeWords />
      <RenderObjects />
      <DoubleNumbers />
      <RenderFromData />
      <ConditionalRender />
      <RankedList />
      <FormatPrices />
      <FullNames />

      {/* filtering */}
      <EvensOnly />
      <LongWordsOnly />
      <AdminsOnly />
      <PriceGreaterThan20 />
      <CaseInsensitive />
      {/* <SearchSimulation /> */}
      <MultipleConditions />
      <EmptyState />
      <PreFilter />

      {/* reducing */}
      <SumNumbers />
      <CountItems />
      <SumPrices />
      <GroupUsers />
      <CountOccurences />
      <LookUp />
      <CartTotal />
      <Stats />
    </>
  );
}

export default App;
