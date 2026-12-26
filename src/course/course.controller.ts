import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/role/role';
import { RoleGuard } from '../auth/role/role.guard';
import { CourseService } from './course.service';
import { Dtocreatecourse } from './dtocreatecourse';

@Controller('course')
export class CourseController {

    constructor(private CourseService:CourseService){}

    @Get('get-all-courses')
    async getallcourses(){
        return await this.CourseService.getallcourses()
    }


    @Get('get-courses/:courseId')
    async getcourses(@Param('courseId') courseId:string){
        return await this.CourseService.getcourses(courseId)
    }

    @Post('create-courses')
    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('ADMIN', 'INSTRUCTOR')
    async createcourses(@Body() data:Dtocreatecourse){
        return await this.CourseService.createcourses(data)
    }

    @Patch('update-courses/:courseId')
    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('ADMIN', 'INSTRUCTOR')
    async updatecourses(@Body() data:Dtocreatecourse,@Param('courseId') courseId:string){
        return await this.CourseService.updatecourses(data,courseId)
    }

    @Delete('delete-courses/:courseId')
    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('ADMIN')
    async deletecourses(@Param('courseId') courseId:string){
        return await this.CourseService.deletecourses(courseId)
    }
}
