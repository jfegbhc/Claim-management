import { Calendar, Views, type View, type Event } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { addHours } from "date-fns";

import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { localizer } from "@/pages/agenda/helpers/calendarLocalizer";
import { getMessages } from "@/pages/agenda/helpers/getMessages";
import { useState } from "react";
import ModalDetail from "@/pages/agenda/Components/ModalDetail";
import { useUiStore } from "@/store/auth/ui.store";
import { ButtonBox } from "@/components/common/ButtonBox";
import ModalAdd from "@/pages/agenda/Components/ModalAdd";

const events = [
  {
    title: "evento 1",
    description: "Hay que comprar el pastel",
    start: new Date(),
    end: addHours(new Date(), 2),
    recipients: [
      { name: "pedro", email: "pedro@example.com" },
      { name: "juan", email: "juan@example.com" },
    ],
    urgency: "high",
  },
];

export const Agenda = () => {
  // @ts-ignore
  const [view, setView] = useState<View>(window.localStorage.getItem("lastCalendarView") ?? Views.MONTH);
  const [date, setDate] = useState<Date>(new Date());
  const [openModalDetail, setOpenModalDetail] = useState<boolean>(false);
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false);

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

  const onDoubleClick = (event: Event) => {
    // setEvent(event);
    // setOpenModalDetail(true);
    // console.log({ doubleClick: event });
  };

  const onSelect = (event: Event) => {
    setSelectedItem(event);
    setOpenModalDetail(true);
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
        startAccessor="start"
        endAccessor="end"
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
        onDoubleClickEvent={onDoubleClick}
        onSelectEvent={onSelect}
      />
      {openModalDetail && (
        <ModalDetail
          onClose={() => {
            setOpenModalDetail(false);
            cleanSelectedItem();
          }}
        />
      )}
      {openModalAdd && <ModalAdd onClose={() => setOpenModalAdd(false)} />}
    </PageLayout>
  );
};
