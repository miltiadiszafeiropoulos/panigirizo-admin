import { useEffect, useState } from "react";

// DATE PICKER
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";

// TIME PICKER
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";

// CSS
import {
  Wrapper,
  InputWrapper,
  Label,
  CalendarIcon,
  DateText,
  HiddenInput,
  ClearButton,
} from "../styles/addFestivalPickers/FestivalDateTimePicker.styled";

// ICONS
import { FaCalendarAlt, FaClock, FaTimes } from "react-icons/fa";

export function FestivalDateTimePicker({ date, time, onDateChange, onTimeChange }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const getSafeDate = (d) => {
    const dt = new Date(d);
    return !isNaN(dt.getTime()) ? dt : null;
  };

  // today's date in yyyy-MM-dd format for native <input type="date">
  const todayString = new Date().toISOString().split("T")[0];

  return (
    <Wrapper>
      {/* DATE */}
      <Label style={{ marginTop: "0px" }}>Date *</Label>
      {isMobile ? (
        <InputWrapper>
          <CalendarIcon>
            <FaCalendarAlt />
          </CalendarIcon>
          <DateText $hasValue={!!date}>{date || "Select date"}</DateText>
          <HiddenInput
            type="date"
            value={date || ""}
            onChange={(e) => onDateChange(e.target.value)}
            required
            min={todayString}  // 🚀 cannot select past dates
          />
        </InputWrapper>
      ) : (
        <InputWrapper>
          <CalendarIcon>
            <FaCalendarAlt />
          </CalendarIcon>
          <DatePicker
            onChange={(d) => onDateChange(d ? d.toISOString().split("T")[0] : "")}
            value={getSafeDate(date)}
            clearIcon={null}
            calendarIcon={null}
            format="dd/MM/yyyy"
            minDate={new Date()} // 🚀 only today or future
            required
          />
          {date && (
            <ClearButton onClick={() => onDateChange("")}>
              <FaTimes />
            </ClearButton>
          )}
        </InputWrapper>
      )}

      {/* TIME */}
      <Label>Time *</Label>
      {isMobile ? (
        <InputWrapper>
          <CalendarIcon>
            <FaClock />
          </CalendarIcon>
          <DateText $hasValue={!!time}>{time || "Select time"}</DateText>
          <HiddenInput
            type="time"
            value={time || ""}
            onChange={(e) => onTimeChange(e.target.value)}
            required
          />
        </InputWrapper>
      ) : (
        <InputWrapper>
          <CalendarIcon>
            <FaClock />
          </CalendarIcon>
          <TimePicker
            value={time}
            onChange={(t) => onTimeChange(t || "")}
            disableClock={false}
            clockIcon={null}
            clearIcon={null}
            format="HH:mm"
            maxDetail="minute"
            openClockOnFocus={true}
            hourPlaceholder="hh"
            minutePlaceholder="mm"
            required // 🚀 enforce requirement
          />
          {time && (
            <ClearButton onClick={() => onTimeChange("")}>
              <FaTimes />
            </ClearButton>
          )}
        </InputWrapper>
      )}
    </Wrapper>
  );
}
