import { useState, useEffect } from "react";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import { BoxWrapper, FilterWrapper, Input, ResetButton} from "../components/styles/components/FestivalFilter.styled"


export function FestivalFilters({ onFilter }) {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    onFilter({ search, startDate, endDate });
  }, [search, startDate, endDate, onFilter]);

  const handleReset = () => {
    setStartDate(null);
    setEndDate(null);
    setSearch("");
    onFilter({ search: "", startDate: null, endDate: null });
  };

  return (
    <BoxWrapper>
      <FilterWrapper>
        {/* Search input */}
        <Input
          type="text"
          placeholder="Search festivals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Start Date */}
        {isMobile ? (
          <Input
            type="date"
            value={startDate ? startDate.toISOString().split("T")[0] : ""}
            onChange={(e) => setStartDate(e.target.value ? new Date(e.target.value) : null)}
          />
        ) : (
          <DatePicker
            onChange={setStartDate}
            value={startDate}
            clearIcon={null}
            format="dd/MM/yyyy"
          />
        )}

        {/* End Date */}
        {isMobile ? (
          <Input
            type="date"
            value={endDate ? endDate.toISOString().split("T")[0] : ""}
            min={startDate ? startDate.toISOString().split("T")[0] : undefined}
            onChange={(e) => setEndDate(e.target.value ? new Date(e.target.value) : null)}
          />
        ) : (
          <DatePicker
            onChange={setEndDate}
            value={endDate}
            minDate={startDate || undefined}
            clearIcon={null}
            format="dd/MM/yyyy"
          />
        )}

        {/* Reset Button */}
        <ResetButton onClick={handleReset}>Reset</ResetButton>
      </FilterWrapper>
    </BoxWrapper>
  );
}
