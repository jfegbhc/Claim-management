import { Calendar, Views, type View, type Event } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { localizer } from "@/pages/agenda/helpers/calendarLocalizer";
import { getMessages } from "@/pages/agenda/helpers/getMessages";
import { useState } from "react";

import { useUiStore } from "@/store/auth/ui.store";
import { ButtonBox } from "@/components/common/ButtonBox";
import ModalAdd from "@/pages/agenda/Components/ModalAdd";
import { events } from "@/pages/agenda/data/events";
import ModalEdit from "@/pages/agenda/Components/ModalEdit";

export const Agenda = () => {
  // @ts-ignore
  const [view, setView] = useState<View>(window.localStorage.getItem("lastCalendarView") ?? Views.MONTH);
  const [date, setDate] = useState<Date>(new Date());
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false);
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false);

  const { setSelectedItem, cleanSelectedItem } = useUiStore();

  const eventStyleGetter = (event: Event, start: Date, end: Date, isSelected: Boolean) => {
    // console.log(event, start, end, isSelected);
    const style = {
      backgroundColor: "rgb(134, 38, 51)",
      borderRadius: "0px",
      opacity: 0.8,
      color: "white",
    };

    return { style };
  };

  const onSelect = (event: Event) => {
    setSelectedItem(event);
    setOpenModalEdit(true);
    // console.log({ doubleClick: event });
  };

  const onViewChanged = (view: View) => {
    setView(view);
    window.localStorage.setItem("lastCalendarView", view);
  };

  return (
    <PageLayout>
      <PageTitle text="Agenda" />
      <ButtonBox
        title="+"
        className="flex items-center justify-center rounded-full w-10 h-10 text-xl font-bold leading-none fixed right-10 bottom-30 z-10 cursor-pointer"
        onClick={() => setOpenModalAdd(true)}
      />
      <Calendar
        culture="es"
        localizer={localizer}
        events={events}
        startAccessor="startDate"
        endAccessor="endDate"
        style={{ height: "70vh" }}
        className="m-5"
        messages={getMessages()}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        defaultView={view}
        view={view}
        date={date}
        onView={(view) => onViewChanged(view)}
        onNavigate={(date) => {
          setDate(new Date(date));
        }}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={onSelect}
      />
      {openModalEdit && (
        <ModalEdit
          onClose={() => {
            setOpenModalEdit(false);
            cleanSelectedItem();
          }}
        />
      )}
      {openModalAdd && <ModalAdd onClose={() => setOpenModalAdd(false)} />}
    </PageLayout>
  );
};
