import {Rect, Txt, Polygon, makeScene2D} from '@motion-canvas/2d';
import {createRef, all} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Create your animations here

  // Add dark background (Darcula theme style)
  view.add(<Rect size={view.size()} fill={'#2b2b2b'} />);

  const square = createRef<Rect>();
  const text = createRef<Txt>();
  const event = createRef<Rect>();
  const adapter = createRef<Rect>();
  const queue = createRef<Rect>();
  const services = Array.from({length: 4}, () => createRef<Polygon>());
  const broadcastEvents = Array.from({length: 4}, () => createRef<Rect>());
  const descriptionText1 = createRef<Txt>();
  const descriptionText2 = createRef<Txt>();

  view.add(
    <>
      <Rect ref={square} size={420} fill={'#f38ba8'} x={-400}>
        <Rect size={400} fill={'#313244'} />
      </Rect>
      <Txt ref={text} text="Case System" fontSize={48} fill={'#cdd6f4'} fontFamily={'Consolas, monospace'} x={-400} y={-250} />
      {/* Line extending from the square */}
      <Rect 
        width={300} 
        height={22} 
        fill={'#6c7086'} 
        x={-40} 
        y={0}
      />
      {/* Adapter at the end of the line */}
      <Rect 
        ref={adapter}
        width={100} 
        height={100} 
        fill={'#89b4fa'} 
        stroke={'#74c7ec'}
        lineWidth={3}
        x={80} 
        y={0}
        radius={4}
      />
      {/* Event Hub - more prominent and hub-like */}
      <Rect 
        ref={queue}
        width={140}
        height={140}
        fill={'#cba6f7'}
        stroke={'#b4befe'}
        lineWidth={4}
        x={250}
        y={0}
        radius={70}
      >
        {/* Center circle to make it look more like a hub */}
        <Rect 
          width={60}
          height={60}
          fill={'#b4befe'}
          radius={30}
        />
        {/* Radiating lines to show it's a hub */}
        <Rect width={4} height={20} fill={'#b4befe'} y={-70} />
        <Rect width={4} height={20} fill={'#b4befe'} y={70} />
        <Rect width={20} height={4} fill={'#b4befe'} x={-70} />
        <Rect width={20} height={4} fill={'#b4befe'} x={70} />
      </Rect>
      {/* Event particle - rendered after queue so it appears on top */}
      <Rect 
        ref={event} 
        width={30}
        height={30}
        radius={15}
        fill={'#a6e3a1'} 
        x={-180} 
        y={0}
      />
      {/* Services to the right of the queue, randomly spread out with plenty of space */}
      {services.map((service, index) => {
        const hexSize = 50;
        const startX = 500; // Start further to the right of the queue
        
        // Random but well-spaced positions, moved further out
        const positions = [
          {x: startX + 0, y: -220},      // Top left
          {x: startX + 220, y: -150},    // Top right
          {x: startX + 220, y: 150},     // Bottom right
          {x: startX + 0, y: 220},       // Bottom left
        ];
        
        const {x: serviceX, y: serviceY} = positions[index];
        
        // Catppuccin pastel colors for services
        const serviceColors = [
          {fill: '#94e2d5', stroke: '#89dceb'}, // Teal/Sky
          {fill: '#f5c2e7', stroke: '#f2cdcd'}, // Pink/Flamingo
          {fill: '#f9e2af', stroke: '#fab387'}, // Yellow/Peach (swapped to avoid event color)
          {fill: '#89b4fa', stroke: '#74c7ec'}, // Blue/Sapphire
        ];
        const colors = serviceColors[index];
        
        return (
          <Polygon
            key={`service-${index}`}
            ref={service}
            sides={6}
            size={hexSize * 2}
            fill={colors.fill}
            stroke={colors.stroke}
            lineWidth={3}
            x={serviceX}
            y={serviceY}
          />
        );
      })}
      {/* Broadcast events - rendered after services so they appear on top */}
      {broadcastEvents.map((broadcastEvent, index) => {
        const startX = 500;
        const positions = [
          {x: startX + 0, y: -220},
          {x: startX + 220, y: -150},
          {x: startX + 220, y: 150},
          {x: startX + 0, y: 220},
        ];
        const {x: targetX, y: targetY} = positions[index];
        
        return (
          <Rect
            key={`broadcast-${index}`}
            ref={broadcastEvent}
            width={30}
            height={30}
            radius={0}
            fill={'#fab387'}
            x={250}
            y={0}
            opacity={0}
          />
        );
      })}
      {/* Description text - part 1 */}
      <Txt
        ref={descriptionText1}
        text="When an event is emitted, it is transformed by the Adapter"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={-view.size().y / 2 + 80}
        textAlign={'center'}
        width={view.size().x - 100}
      />
      {/* Description text - part 2 */}
      <Txt
        ref={descriptionText2}
        text="When the event reaches the Event Hub, it is broadcast to all listeners"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={-view.size().y / 2 + 130}
        textAlign={'center'}
        width={view.size().x - 100}
      />
    </>
  );

  // Pulse the Case System and start event movement
  yield* square().scale(1, 0).to(1.1, 0.2).to(1, 0.2);
  yield* event().x(-180, 0).to(80, 2);
  
  // Transform the event to a peach square when it reaches the adapter
  yield* event().fill('#a6e3a1', 0).to('#fab387', 0.3);
  yield* event().radius(15, 0).to(0, 0.3);
  
  // Pulse the adapter, then continue event movement
  yield* adapter().scale(1, 0).to(1.15, 0.2).to(1, 0.2);
  yield* event().x(80, 0).to(250, 1.5);
  
  // Pulse the queue, then start broadcast
  yield* queue().scale(1, 0).to(1.15, 0.2).to(1, 0.2);
  
  // Hide the main event and show all broadcast events at the queue
  const startX = 500;
  const positions = [
    {x: startX + 0, y: -220},
    {x: startX + 220, y: -150},
    {x: startX + 220, y: 150},
    {x: startX + 0, y: 220},
  ];
  
  yield* all(
    event().opacity(1, 0).to(0, 0.2),
    ...broadcastEvents.map((broadcastEvent, index) => {
      return broadcastEvent().opacity(0, 0).to(1, 0.1);
    })
  );
  
  // Broadcast to all services simultaneously
  yield* all(
    ...broadcastEvents.map((broadcastEvent, index) => {
      const {x: targetX, y: targetY} = positions[index];
      return all(
        broadcastEvent().x(250, 0).to(targetX, 1.5),
        broadcastEvent().y(0, 0).to(targetY, 1.5)
      );
    })
  );
  
  // Dissolve all events and pulse services when they reach their services
  yield* all(
    ...broadcastEvents.map((broadcastEvent) => {
      return broadcastEvent().opacity(1, 0).to(0, 0.5);
    }),
    ...services.map((service) => {
      return service().scale(1, 0).to(1.15, 0.2).to(1, 0.2);
    })
  );
});
