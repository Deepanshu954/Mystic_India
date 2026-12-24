import React, { useEffect, useRef, useState } from 'react';
import { Clock, Moon, Send, Sun, Wand2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { stateData } from '@/data/stateData';
import { createItinerary, findState, parseTripRequest } from '@/lib/itinerary';
import type { TimeOfDay, TripPlan } from '@/types';

const BACKGROUND =
  'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&w=1200&q=70';

interface TripAssistantProps {
  onClose: () => void;
  onComplete: (plan: Omit<TripPlan, 'id'>) => void;
  currentPlan: TripPlan;
}

interface AssistantMessage {
  text: string;
  sender: 'user' | 'bot';
}

/** Fills in a day-by-day plan from the site's own state data. It follows rules and does not use an AI model. */
const TripAssistant: React.FC<TripAssistantProps> = ({ onClose, onComplete, currentPlan }) => {
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'time'>('chat');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<TimeOfDay>('morning');
  const [selectedState, setSelectedState] = useState(currentPlan.destination);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      text: "Tell me where you'd like to go and for how many days, and I'll fill in a plan for every day. For example: '5 days in Kerala'.",
      sender: 'bot',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages]);

  const say = (text: string, sender: AssistantMessage['sender'] = 'bot') =>
    setMessages((previous) => [...previous, { text, sender }]);

  const handleStateChange = (name: string) => {
    setSelectedState(name);
    say(`${name} it is! How many days would you like to stay?`);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) {
      return;
    }
    say(text, 'user');
    setInput('');

    const request = parseTripRequest(text, selectedState, currentPlan.duration);
    if (!request) {
      say("I didn't understand that. Try '5 days in Rajasthan', or choose a state above and tell me the number of days.");
      return;
    }

    const state = findState(request.destination);
    if (!state) {
      say(`I don't know "${request.destination}". Please choose an Indian state or union territory from the list.`);
      return;
    }

    onComplete({
      title: `${request.days}-Day Journey to ${state.name}`,
      destination: state.name,
      date: currentPlan.date,
      duration: request.days,
      status: currentPlan.status,
      itinerary: createItinerary(state, request.days, selectedTimeOfDay),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div 
        className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden flex flex-col"
        style={{ maxHeight: '85vh' }}
      >
        <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-700 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wand2 className="h-5 w-5" />
            <h3 className="font-semibold">Trip Assistant</h3>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close" className="text-white hover:bg-white/10">
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'chat' | 'time')}>
          <TabsList className="w-full bg-gray-100 dark:bg-gray-800 p-0 rounded-none">
            <TabsTrigger value="chat" className="flex-1">Chat</TabsTrigger>
            <TabsTrigger value="time" className="flex-1">Time Options</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chat" className="p-0 m-0">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Destination</label>
                <Select 
                  value={selectedState} 
                  onValueChange={handleStateChange}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a state" />
                  </SelectTrigger>
                  <SelectContent>
                    {stateData.map((state) => (
                      <SelectItem key={state.id} value={state.name}>
                        {state.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div 
              className="h-[300px] sm:h-[400px] overflow-y-auto p-4 space-y-4"
              style={{ 
                backgroundImage: `url(${BACKGROUND})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`${
                    message.sender === 'user' 
                      ? 'ml-auto bg-gradient-to-r from-indigo-600 to-purple-700 text-white' 
                      : 'mr-auto bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-gray-200'
                  } rounded-lg p-3 max-w-[80%] shadow-sm backdrop-blur-sm`}
                >
                  {message.text}
                </div>
              ))}
              
              <div ref={endRef} />
            </div>
          </TabsContent>
          
          <TabsContent value="time" className="p-4 m-0">
            <div className="space-y-4">
              <h4 className="text-lg font-medium">Select Time of Day for Activities</h4>
              <p className="text-sm text-muted-foreground">Choose when you prefer to do activities on your journey. This will apply to all days.</p>
              
              <RadioGroup 
                value={selectedTimeOfDay} 
                onValueChange={(value) => setSelectedTimeOfDay(value as TimeOfDay)}
                className="grid grid-cols-2 gap-4"
              >
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="morning" id="morning" />
                  <Label htmlFor="morning" className="flex items-center gap-2 cursor-pointer">
                    <Sun className="h-5 w-5 text-amber-500" />
                    <span>Morning</span>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="afternoon" id="afternoon" />
                  <Label htmlFor="afternoon" className="flex items-center gap-2 cursor-pointer">
                    <Sun className="h-5 w-5 text-orange-500" />
                    <span>Afternoon</span>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="evening" id="evening" />
                  <Label htmlFor="evening" className="flex items-center gap-2 cursor-pointer">
                    <Sun className="h-5 w-5 text-red-500" />
                    <span>Evening</span>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="night" id="night" />
                  <Label htmlFor="night" className="flex items-center gap-2 cursor-pointer">
                    <Moon className="h-5 w-5 text-indigo-500" />
                    <span>Night</span>
                  </Label>
                </div>
              </RadioGroup>
              
              <div className="pt-4 border-t">
                <p className="text-sm mb-2">Your choice applies to every day of the next plan.</p>
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-md flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="text-indigo-600 dark:text-indigo-400">
                    Current time preference: <strong>{selectedTimeOfDay.charAt(0).toUpperCase() + selectedTimeOfDay.slice(1)}</strong>
                  </span>
                </div>
              </div>
            </div>
          </TabsContent>
          
        </Tabs>
        
        {activeTab === 'chat' && (
          <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
            <Input
              placeholder="For example: 5 days in Kerala"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1"
            />
            <Button 
              onClick={handleSend} 
              disabled={!input.trim()}
              aria-label="Send"
              className="bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-700 hover:to-purple-800"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripAssistant;
