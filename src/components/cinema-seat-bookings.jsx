import React, { useMemo, useState } from "react";

const CinemaSeatBooking = ({
  layout = {
    rows: 8,
    seatsPerRow: 12,
    aislePoisition: 5,
  },
  seatType = {
    regular: { name: "REGULAR", price: 150, rows: [0, 1, 2] },
    premium: { name: "PREMIUM", price: 450, rows: [3, 4, 5] },
    vip: { name: "VIP", price: 250, rows: [6, 7] },
  },
  bookedSeats = [],
  currency = "₹",
  onBookingComplete = () => { },
  title = "Cinema Booking",
  subtitle = "Proceed to book seat",
}) => {

  const colors = ["indigo", "pink", "gray"];
  const getSeatType = (row) => {
    const seatTypeEntries = Object.entries(seatType);

    for (let i = 0; i < seatTypeEntries.length; i++) {
      const [type, info] = seatTypeEntries[i];
      if (info.rows.includes(row)) {
        const color = colors[i % colors.length];
        return { type, color, ...info };
      }
    }

    const [firstType, firstInfo] = seatTypeEntries[0];
    return { type: firstType, color: colors[0], ...firstInfo };

  }

  const initializeSeats = useMemo(() => {
    const seats = [];
    for (let row = 0; row < layout.rows; row++) {
      const seatRow = [];
      const seatTypeInfo = getSeatType(row);

      for (let seat = 0; seat < layout.seatsPerRow; seat++) {
        const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
        seatRow.push({
          id: seatId,
          row,
          seat,
          type: seatTypeInfo?.type || "regular",
          price: seatTypeInfo?.price || 150,
          color: seatTypeInfo?.color || "blue",
          status: bookedSeats.includes(seatId) ? "booked" : "available",
          selected: false,
        });
      }
      seats.push(seatRow);
    }
    return seats;
  }, [layout, seatType, bookedSeats]);
  const [seats, setSeats] = useState(initializeSeats);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const getColorClass = (color) => {
    const colorMap = {
      blue: "bg-blue-200 border-blue-400 text-blue-800 hover:bg-blue-300 hover:border-blue-500",
      purple: "bg-purple-200 border-purple-400 text-purple-800 hover:bg-purple-300 hover:border-purple-500",
      green: "bg-green-200 border-green-400 text-green-800 hover:bg-green-300 hover:border-green-500",
      yellow: "bg-yellow-200 border-yellow-400 text-yellow-800 hover:bg-yellow-300 hover:border-yellow-500",
      indigo: "bg-indigo-200 border-indigo-400 text-indigo-800 hover:bg-indigo-300 hover:border-indigo-500",
      pink: "bg-pink-200 border-pink-400 text-pink-800 hover:bg-pink-300 hover:border-pink-500",
      gray: "bg-gray-200 border-gray-400 text-gray-800 hover:bg-gray-300 hover:border-gray-500",
    }

    return colorMap[color] || colorMap["blue"];
  }
  const getSeatClassName = (seat) => {

    const baseClass = "w-8 h-8 sm:w-10 sm:h-10 lg:h-12 lg:w-12 mx-1 rounded-t-lg border-2 transition-all duration-200 bg-blue-100 border-blue-300 text-blue-800 flex items-center justify-center text-sm sm:text-base lg:text-lg font-semibold cursor-pointer ";

    if (seat.status === "booked") {
      return `${baseClass}  bg-gray-400 border-gray-500 text-gray-600 cursor-not-allowed`;
    }

    if (seat.selected) {
      return `${baseClass} bg-green-600 border-green-800 text-white scale-110`;
    }

    return `${baseClass} ${getColorClass(seat.color)}`;
  }

  const handleSeatClick = (rowIndex, seatIndex) => () => {
    const seat = seats[rowIndex][seatIndex];
    if (seat.status === "booked") {
      return;
    }

    const isCurrentlySelected = seat.selected;
    setSeats((prevSeats) => {
      return prevSeats.map((seatRow, rIndex) => {
        return seatRow.map((s, sIndex) => {
          if (rIndex === rowIndex && sIndex === seatIndex) {
            return {
              ...s,
              selected: !isCurrentlySelected,
            };
          }
          return s;
        });
      })
    })

    if (isCurrentlySelected) {
      setSelectedSeats((prevSelectedSeats) => {
        return prevSelectedSeats.filter((s) => s.id !== seat.id);
      });
    } else {
      setSelectedSeats((prevSelectedSeats) => {
        return [...prevSelectedSeats, seat];
      });
    }
  }

  const renderSeatSection = (seatRow, start, end) => {
    return seatRow.slice(start, end).map((seat, seatIndex) => {
      return (
        <div className={getSeatClassName(seat)} key={seatIndex} title={`Row ${String.fromCharCode(65 + seat.row)} Seat ${seat.seat + 1} - ${currency}${seat.price}`} onClick={handleSeatClick(seat.row, start + seatIndex)}>
          {start + seatIndex + 1}
        </div>
      )
    })
  }

  const handleBookingComplete = () => {
    if (selectedSeats.length === 0) {
      alert("No seats selected for booking.");
      return;
    }

    setSeats((prevSeats) => {
      return prevSeats.map((seatRow) => {
        return seatRow.map((seat) => {
          if (selectedSeats.find((s) => s.id === seat.id)) {
            return {
              ...seat,
              status: "booked",
              selected: false,
            }
          }
          return seat;
        })
      })
    });

    onBookingComplete({
      seats: selectedSeats,
      totalAmount: selectedSeats.reduce((total, seat) => total + seat.price, 0),
      seatIds: selectedSeats.map((seat) => seat.id),
    });

    setSelectedSeats([]);
  }

  const uniqueSeatTypes = Object.entries(seatType).map(([type, info], index) => {
    return {
      type,
      color: colors[index % colors.length],
      ...info
    }
  })
  return (
    <div className="w-full min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl bg-white mx-auto text-center mb-6 shadow-lg p-6 rounded">
        <h1 className="tex-2xl lg:text3xl font-bold mb-2 text-gray-800">{title}</h1>
        <span className="tet-gray-600 mb-6">{subtitle}</span>


        {/* Screen */}
        <div className="mt-6 flex flex-col items-center">
          <div className="w-full h-4 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded mb-2 shadow-inner"></div>

          <p className="">Screen</p>
        </div>
        {/* Seats Layout */}
        <div className="mb-6 overflow-x-auto " >
          <div className="flex flex-col items-center min-w-max">
            {
              seats.map((seatRow, rowIndex) => {
                return <div key={rowIndex} className="flex items-center mb-2">
                  <span className="w-6 text-left mr-2 font-bold text-gray-600">{String.fromCharCode(65 + rowIndex)}</span>

                  {renderSeatSection(seatRow, 0, layout.aislePoisition)}
                  <div className="w-8"></div>
                  {renderSeatSection(seatRow, layout.aislePoisition, layout.seatsPerRow)}
                </div>
              })
            }
          </div>
        </div>
        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-6 bg-gray-50 rounded-lg p-4 shadow-inner">
          {uniqueSeatTypes.map((seatTypeInfo, index) => {
            return (
              <div key={index} className="flex items-center">
                <div className={`w-6 h-6 rounded-t-lg mr-2 border-2 ${getColorClass(seatTypeInfo.color) || "bg-blue-100 border-blue-300"}`}></div>
                <span className="font-semibold text-gray-700">{seatTypeInfo.name || "Regular"} ({currency}{seatTypeInfo.price})</span>
              </div>
            )
          })}

          <div className="flex items-center">
            <div className={`w-6 h-6 rounded-t-lg mr-2 border-2" bg-green-500 border-green-600"`}></div>
            <span className="font-semibold text-gray-700">Selected</span>
          </div>

          <div className="flex items-center">
            <div className={`w-6 h-6 rounded-t-lg mr-2 border-2 border-gray-600 bg-gray-500 `}></div>
            <span className="font-semibold text-gray-700">Booked</span>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <h3 className="font-bold text-lg mb-2">Booking Summary</h3>
          {
            selectedSeats.length === 0 ? () => (<p className="text-gray-600">No seats selected</p>) : (
              <div className="flex flex-col gap-2">
                <p className="text-gray-700">Selected Seats:</p>
                <span className="font-mono text-gray-800">{selectedSeats.map((seat) => seat.id).join(", ")}</span>
                <p className="text-gray-700 mt-2">Total Price: <span className="font-bold">{currency}{selectedSeats.reduce((total, seat) => total + seat.price, 0)}</span></p>
              </div>
            )
          }

        </div>

        {/* Button */}

        <button onClick={handleBookingComplete} disabled={selectedSeats.length === 0} className={`px-6 py-3 rounded-lg text-white font-bold transition-all duration-200 ${selectedSeats.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}>
          {
            selectedSeats.length === 0 ? 'Select Seats to Book' : `Book ${selectedSeats.length} Seat(s) - ${currency}${selectedSeats.reduce((total, seat) => total + seat.price, 0)}`
          }
        </button>

      </div>


    </div>
  );
};

export default CinemaSeatBooking;
