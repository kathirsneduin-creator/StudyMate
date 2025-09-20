"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, TrendingUp, Brain, Target, Zap, Settings } from "lucide-react"

export function SpacedRepetition() {
  const [selectedInterval, setSelectedInterval] = useState("optimal")

  const reviewSchedule = [
    {
      date: "Today",
      cards: 23,
      sets: ["Mathematics Formulas", "Physics Constants"],
      priority: "high",
      estimatedTime: 15,
    },
    {
      date: "Tomorrow",
      cards: 18,
      sets: ["Chemistry Elements", "Biology Terms"],
      priority: "medium",
      estimatedTime: 12,
    },
    {
      date: "In 3 days",
      cards: 12,
      sets: ["History Dates"],
      priority: "low",
      estimatedTime: 8,
    },
    {
      date: "In 1 week",
      cards: 35,
      sets: ["Mathematics Formulas", "Physics Constants", "Chemistry Elements"],
      priority: "medium",
      estimatedTime: 25,
    },
  ]

  const retentionData = [
    { interval: "1 day", retention: 95, cards: 45 },
    { interval: "3 days", retention: 88, cards: 38 },
    { interval: "1 week", retention: 82, cards: 32 },
    { interval: "2 weeks", retention: 75, cards: 28 },
    { interval: "1 month", retention: 68, cards: 24 },
    { interval: "3 months", retention: 62, cards: 18 },
  ]

  const algorithmSettings = [
    {
      name: "Initial Interval",
      description: "Time before first review",
      value: "1 day",
      optimal: true,
    },
    {
      name: "Easy Multiplier",
      description: "Interval increase for easy cards",
      value: "2.5x",
      optimal: true,
    },
    {
      name: "Hard Multiplier",
      description: "Interval decrease for hard cards",
      value: "0.6x",
      optimal: false,
    },
    {
      name: "Minimum Ease Factor",
      description: "Lowest ease factor allowed",
      value: "1.3",
      optimal: true,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Spaced Repetition Schedule</h2>
          <p className="text-muted-foreground">AI-optimized review schedule for maximum retention</p>
        </div>
        <Button variant="outline">
          <Settings className="h-4 w-4 mr-2" />
          Algorithm Settings
        </Button>
      </div>

      <Tabs defaultValue="schedule" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="schedule">Review Schedule</TabsTrigger>
          <TabsTrigger value="retention">Retention Analysis</TabsTrigger>
          <TabsTrigger value="algorithm">Algorithm</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviewSchedule.map((schedule, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{schedule.date}</CardTitle>
                    <Badge
                      variant={
                        schedule.priority === "high"
                          ? "destructive"
                          : schedule.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {schedule.priority} priority
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Cards to review</span>
                    <span className="font-medium">{schedule.cards}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated time</span>
                    <span className="font-medium">{schedule.estimatedTime} min</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-sm text-muted-foreground">Study sets:</span>
                    <div className="flex flex-wrap gap-1">
                      {schedule.sets.map((set, setIndex) => (
                        <Badge key={setIndex} variant="outline" className="text-xs">
                          {set}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full mt-3" variant={schedule.date === "Today" ? "default" : "outline"}>
                    {schedule.date === "Today" ? "Start Review" : "Schedule Review"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="retention" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Retention Curve
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {retentionData.map((data, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{data.interval}</span>
                      <span className="font-medium">{data.retention}%</span>
                    </div>
                    <Progress value={data.retention} className="h-2" />
                    <div className="text-xs text-muted-foreground">{data.cards} cards at this interval</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">87%</div>
                    <div className="text-xs text-muted-foreground">Average Retention</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">2.3</div>
                    <div className="text-xs text-muted-foreground">Avg Ease Factor</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">156</div>
                    <div className="text-xs text-muted-foreground">Cards Mastered</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">12</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Learning Efficiency</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="algorithm" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Algorithm Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {algorithmSettings.map((setting, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{setting.name}</div>
                    <div className="text-sm text-muted-foreground">{setting.description}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{setting.value}</span>
                    {setting.optimal && (
                      <Badge variant="secondary" className="text-xs">
                        <Zap className="h-3 w-3 mr-1" />
                        Optimal
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
              <Button className="w-full bg-transparent" variant="outline">
                Customize Algorithm
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="font-medium text-blue-900">Optimal Study Time</div>
                  <div className="text-sm text-blue-700">
                    Your retention is highest when studying between 9-11 AM. Consider scheduling reviews during this
                    time.
                  </div>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-medium text-green-900">Difficulty Adjustment</div>
                  <div className="text-sm text-green-700">
                    Mathematics cards show 95% retention. Consider increasing difficulty or adding advanced concepts.
                  </div>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="font-medium text-orange-900">Review Frequency</div>
                  <div className="text-sm text-orange-700">
                    Physics concepts need more frequent reviews. Reducing intervals by 20% could improve retention.
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Study Pattern Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Most Active Day</span>
                    <span className="font-medium">Tuesday</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Peak Performance Time</span>
                    <span className="font-medium">10:30 AM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Average Session Length</span>
                    <span className="font-medium">23 minutes</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Preferred Difficulty</span>
                    <span className="font-medium">Medium</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground mb-2">Weekly Progress</div>
                  <div className="grid grid-cols-7 gap-1">
                    {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                      <div key={index} className="text-center">
                        <div className="text-xs text-muted-foreground">{day}</div>
                        <div
                          className={`h-8 rounded mt-1 ${
                            index === 1 ? "bg-primary" : index === 2 || index === 4 ? "bg-primary/60" : "bg-muted"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
